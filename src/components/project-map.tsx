import * as React from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, Compass, Info, MapPin, RotateCcw, X } from 'lucide-react';
import type { ActiveProject } from '@/lib/projects-content';

export interface ProjectMapProps {
  projects: ActiveProject[];
  selectedSlug?: string;
  onSelectProject?: (slug: string | undefined) => void;
  singleProjectMode?: boolean;
  className?: string;
  height?: string | number;
}

export function ProjectMap({
  projects,
  selectedSlug,
  onSelectProject,
  singleProjectMode = false,
  className = '',
  height = 520,
}: ProjectMapProps) {
  const mapContainerRef = React.useRef<HTMLDivElement>(null);
  const mapInstanceRef = React.useRef<any>(null);
  const leafletRef = React.useRef<any>(null);
  const markersRef = React.useRef<Record<string, any>>({});
  const [isClient, setIsClient] = React.useState(false);
  const [mapReady, setMapReady] = React.useState(false);
  const [activeSlug, setActiveSlug] = React.useState<string | undefined>(
    selectedSlug || (singleProjectMode && projects[0] ? projects[0].slug : undefined),
  );

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  React.useEffect(() => {
    setActiveSlug(
      selectedSlug || (singleProjectMode && projects[0] ? projects[0].slug : undefined),
    );
  }, [selectedSlug, singleProjectMode, projects]);

  const activeProject = React.useMemo(
    () => projects.find((p) => p.slug === activeSlug),
    [projects, activeSlug],
  );

  // Initialize Leaflet client-side only
  React.useEffect(() => {
    if (!isClient || !mapContainerRef.current) return;

    let isMounted = true;

    async function initLeaflet() {
      try {
        const L = (await import('leaflet')).default;
        await import('leaflet/dist/leaflet.css');

        if (!isMounted || !mapContainerRef.current) return;

        if (mapInstanceRef.current) {
          mapInstanceRef.current.remove();
          mapInstanceRef.current = null;
        }

        leafletRef.current = L;

        const defaultCenter: [number, number] =
          singleProjectMode && projects[0]
            ? [projects[0].coordinates.lat, projects[0].coordinates.lng]
            : [8.35, 38.4];
        const defaultZoom = singleProjectMode ? 8 : 6.4;

        const map = L.map(mapContainerRef.current, {
          center: defaultCenter,
          zoom: defaultZoom,
          minZoom: 5,
          maxZoom: 16,
          scrollWheelZoom: false,
          zoomControl: true,
        });

        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 18,
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
        }).addTo(map);

        const markersMap: Record<string, any> = {};

        projects.forEach((project) => {
          const isSelected = project.slug === activeSlug;
          const markerHtml = `
            <div class="custom-marker-wrapper ${isSelected ? 'is-selected' : ''}" data-slug="${project.slug}">
              <div class="marker-pulse"></div>
              <div class="marker-pin">
                <span class="marker-index">${project.index}</span>
              </div>
              <div class="marker-tooltip">${project.title}</div>
            </div>
          `;

          const customIcon = L.divIcon({
            className: 'custom-leaflet-marker',
            html: markerHtml,
            iconSize: [38, 38],
            iconAnchor: [19, 19],
            popupAnchor: [0, -22],
          });

          const marker = L.marker([project.coordinates.lat, project.coordinates.lng], {
            icon: customIcon,
            title: project.title,
          }).addTo(map);

          const popupContent = singleProjectMode
            ? `
            <div class="map-pill-popup">
              <span class="map-pill-dot" aria-hidden="true"></span>
              <span class="map-pill-text">
                <strong>Project ${project.index}</strong> · ${project.coordinates.label}
              </span>
            </div>
          `
            : `
            <div class="map-pill-popup">
              <span class="map-pill-dot" aria-hidden="true"></span>
              <span class="map-pill-text">
                <strong>${project.index}</strong> · ${project.coordinates.label}
              </span>
              <a href="/projects/${project.slug}" class="map-pill-link">View &rarr;</a>
            </div>
          `;

          marker.bindPopup(popupContent, {
            maxWidth: 280,
            minWidth: 120,
            closeButton: false,
            offset: [0, -18],
            autoPanPadding: [24, 24],
            className: 'custom-leaflet-popup',
          });

          marker.on('click', () => {
            setActiveSlug(project.slug);
            onSelectProject?.(project.slug);
          });

          markersMap[project.slug] = marker;
        });

        markersRef.current = markersMap;
        mapInstanceRef.current = map;

        // Auto-fit bounds to all Ethiopian projects so no pins clip off-screen
        if (!singleProjectMode && projects.length > 1) {
          const bounds = L.latLngBounds(
            projects.map((p) => [p.coordinates.lat, p.coordinates.lng] as [number, number]),
          );
          map.fitBounds(bounds, { padding: [56, 56], maxZoom: 7.5 });
        }

        setMapReady(true);
      } catch (err) {
        console.error('Error initializing map:', err);
      }
    }

    initLeaflet();

    return () => {
      isMounted = false;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [isClient, projects, singleProjectMode]);

  // Sync selected pin styling and flyTo when activeSlug changes
  React.useEffect(() => {
    if (!mapReady || !mapInstanceRef.current) return;

    Object.entries(markersRef.current).forEach(([slug, marker]) => {
      const el = marker.getElement?.();
      const wrapper = el?.querySelector('.custom-marker-wrapper');
      if (wrapper) {
        wrapper.classList.toggle('is-selected', slug === activeSlug);
      }
    });

    if (!activeSlug) return;
    const marker = markersRef.current[activeSlug];
    const project = projects.find((p) => p.slug === activeSlug);
    if (marker && project) {
      mapInstanceRef.current.flyTo(
        [project.coordinates.lat, project.coordinates.lng],
        singleProjectMode ? 9 : 8.5,
        { duration: 0.9 },
      );
      if (singleProjectMode) {
        marker.openPopup();
      }
    }
  }, [activeSlug, mapReady, projects, singleProjectMode]);

  const handleResetView = () => {
    setActiveSlug(undefined);
    onSelectProject?.(undefined);
    if (!mapInstanceRef.current) return;
    mapInstanceRef.current.closePopup();
    if (singleProjectMode && projects[0]) {
      mapInstanceRef.current.flyTo(
        [projects[0].coordinates.lat, projects[0].coordinates.lng],
        8,
        { duration: 0.9 },
      );
    } else if (leafletRef.current && projects.length > 1) {
      const bounds = leafletRef.current.latLngBounds(
        projects.map((p) => [p.coordinates.lat, p.coordinates.lng] as [number, number]),
      );
      mapInstanceRef.current.flyToBounds(bounds, { padding: [56, 56], maxZoom: 7.5, duration: 0.9 });
    } else {
      mapInstanceRef.current.flyTo([8.35, 38.4], 6.4, { duration: 0.9 });
    }
  };

  const handleFlyToProject = (slug: string) => {
    setActiveSlug(slug);
    onSelectProject?.(slug);
  };

  return (
    <div className={`project-map-wrapper ${className}`}>
      {/* Top map controls */}
      <div className="project-map-header">
        <div className="project-map-title">
          <Compass className="w-4 h-4 text-[#84e34a]" />
          <span>
            {singleProjectMode
              ? 'Project Geographic Location'
              : 'Interactive Project Portfolio Map — Ethiopia'}
          </span>
        </div>
        <div className="project-map-actions">
          <button
            type="button"
            onClick={handleResetView}
            className="project-map-btn"
            title="Reset to Ethiopia overview"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset View</span>
          </button>
        </div>
      </div>

      {/* Multi-project selector pills */}
      {!singleProjectMode && projects.length > 1 && (
        <div className="project-map-tabs" role="tablist" aria-label="Select a project on the map">
          <button
            type="button"
            role="tab"
            aria-selected={!activeSlug}
            className={`project-map-tab ${!activeSlug ? 'is-active' : ''}`}
            onClick={handleResetView}
          >
            All Ethiopia ({projects.length})
          </button>
          {projects.map((p) => (
            <button
              key={p.slug}
              type="button"
              role="tab"
              aria-selected={activeSlug === p.slug}
              className={`project-map-tab ${activeSlug === p.slug ? 'is-active' : ''}`}
              onClick={() => handleFlyToProject(p.slug)}
            >
              <span className="tab-index">{p.index}</span>
              <span className="tab-title">{p.title.split(',')[0]}</span>
            </button>
          ))}
        </div>
      )}

      {/* Map Canvas + Clean Selected Project Info Drawer */}
      <div className="project-map-stage">
        <div
          ref={mapContainerRef}
          className="project-map-canvas"
          style={{ height: typeof height === 'number' ? `${height}px` : height }}
        >
          {!isClient && (
            <div className="project-map-fallback">
              <div className="fallback-inner">
                <MapPin className="w-8 h-8 text-primary animate-bounce" />
                <p>Loading interactive project map...</p>
              </div>
            </div>
          )}
        </div>

        {!singleProjectMode && activeProject && (
          <aside className="project-map-drawer" aria-live="polite">
            <div className="project-map-drawer-top">
              <span className="project-map-drawer-meta">
                Project {activeProject.index} · {activeProject.status}
              </span>
              <button
                type="button"
                className="project-map-drawer-close"
                aria-label="Close project preview"
                onClick={handleResetView}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <h3>{activeProject.title}</h3>
            <div className="project-map-drawer-loc">
              <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
              <span>{activeProject.location}</span>
            </div>
            <span className="precision-badge">📍 {activeProject.coordinates.precision}</span>
            <p>{activeProject.summary}</p>
            <div className="project-map-drawer-actions">
              <Link
                to="/projects/$slug"
                params={{ slug: activeProject.slug }}
                className="project-map-drawer-btn"
              >
                <span>Explore Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>
        )}
      </div>

      {/* Geographic precision disclosure bar */}
      <div className="project-map-footer">
        <div className="precision-info">
          <Info className="w-3.5 h-3.5 text-primary flex-shrink-0" />
          <span>
            <strong>Location Note:</strong> Markers indicate verified district, municipal, or
            regional landscape centers. Where site-level coordinates are in active development or
            confidential, approximate regional markers are displayed.
          </span>
        </div>
      </div>
    </div>
  );
}
