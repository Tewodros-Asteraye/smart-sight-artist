import * as React from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Compass, Info, MapPin, RotateCcw, X } from 'lucide-react';
import type { LayerGroup, Map as LeafletMap, Marker } from 'leaflet';
import type { ActiveProject } from '@/lib/projects-content';
import { spaceMapMarkers } from '@/lib/map-marker-layout';
import { Button } from '@/components/ui/button';

export interface ProjectMapProps {
  projects: ActiveProject[];
  selectedSlug?: string | undefined;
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
  const containerRef = React.useRef<HTMLDivElement>(null);
  const mapRef = React.useRef<LeafletMap | null>(null);
  const markersRef = React.useRef<Record<string, Marker>>({});
  const selectionCallback = React.useRef(onSelectProject);
  selectionCallback.current = onSelectProject;
  const [ready, setReady] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  const [activeSlug, setActiveSlug] = React.useState<string | undefined>(
    selectedSlug ?? (singleProjectMode ? projects[0]?.slug : undefined),
  );
  const active = projects.find((project) => project.slug === activeSlug);

  React.useEffect(() => {
    if (selectedSlug) setActiveSlug(selectedSlug);
    else if (singleProjectMode) setActiveSlug(projects[0]?.slug);
  }, [selectedSlug, singleProjectMode, projects]);

  React.useEffect(() => {
    let cancelled = false;
    let observer: ResizeObserver | undefined;
    let map: LeafletMap | undefined;
    setReady(false);
    setFailed(false);

    async function initialize() {
      try {
        const L = (await import('leaflet')).default;
        await import('leaflet/dist/leaflet.css');
        if (cancelled || !containerRef.current) return;

        map = L.map(containerRef.current, {
          center: [8.5, 38.8],
          zoom: 6,
          minZoom: 3,
          maxZoom: 17,
          scrollWheelZoom: false,
        });
        mapRef.current = map;

        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
        }).addTo(map);

        const leaders: LayerGroup = L.layerGroup().addTo(map);
        const markers: Record<string, Marker> = {};

        for (const project of projects) {
          const icon = L.divIcon({
            className: 'custom-leaflet-marker',
            html: `<div class="marker-pin"><span>${project.index}</span></div>`,
            iconSize: [34, 34],
            iconAnchor: [17, 17],
            popupAnchor: [0, -18],
          });

          const marker = L.marker([project.coordinates.lat, project.coordinates.lng], {
            icon,
            title: project.title,
            alt: project.title,
            keyboard: true,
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
            selectionCallback.current?.(project.slug);
          });

          markers[project.slug] = marker;
        }

        markersRef.current = markers;

        const spreadPins = () => {
          if (!map) return;
          leaders.clearLayers();
          const points = projects.map((project) =>
            map!.latLngToLayerPoint([project.coordinates.lat, project.coordinates.lng]),
          );
          const placed = spaceMapMarkers(points);
          projects.forEach((project, index) => {
            const source = points[index];
            const target = placed[index];
            const marker = markers[project.slug];
            if (!source || !target || !marker || !map) return;
            const dx = target.x - source.x;
            const dy = target.y - source.y;
            marker.setIcon(
              L.divIcon({
                className: 'custom-leaflet-marker',
                html: `<div class="marker-pin"><span>${project.index}</span></div>`,
                iconSize: [34, 34],
                iconAnchor: [17 - dx, 17 - dy],
                popupAnchor: [dx, dy - 18],
              }),
            );
            if (Math.hypot(dx, dy) > 1) {
              L.polyline(
                [
                  [project.coordinates.lat, project.coordinates.lng],
                  map.layerPointToLatLng(L.point(target.x, target.y)),
                ],
                { color: 'currentColor', weight: 1, opacity: 0.6, interactive: false },
              ).addTo(leaders);
            }
          });
        };

        map.on('zoomend moveend', spreadPins);

        if (projects.length === 1 && projects[0]) {
          map.setView([projects[0].coordinates.lat, projects[0].coordinates.lng], 9);
          markers[projects[0].slug]?.openPopup();
        } else if (projects.length) {
          map.fitBounds(
            L.latLngBounds(
              projects.map((p) => [p.coordinates.lat, p.coordinates.lng] as [number, number]),
            ),
            { padding: [60, 60], maxZoom: 9 },
          );
        }

        spreadPins();
        observer = new ResizeObserver(() => {
          map?.invalidateSize();
        });
        observer.observe(containerRef.current);
        setReady(true);
      } catch (error) {
        if (!cancelled) {
          setFailed(true);
          console.error('Project map could not load:', error);
        }
      }
    }

    void initialize();

    return () => {
      cancelled = true;
      observer?.disconnect();
      map?.remove();
      mapRef.current = null;
      markersRef.current = {};
    };
  }, [projects, singleProjectMode]);

  React.useEffect(() => {
    if (!ready || !active || !mapRef.current) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    mapRef.current.setView([active.coordinates.lat, active.coordinates.lng], 9, {
      animate: !reduceMotion,
    });
    for (const [slug, marker] of Object.entries(markersRef.current)) {
      marker.getElement()?.classList.toggle('is-selected', slug === activeSlug);
    }
    if (singleProjectMode) {
      markersRef.current[active.slug]?.openPopup();
    }
  }, [active, activeSlug, ready, singleProjectMode]);

  function resetView() {
    const map = mapRef.current;
    if (!map || !projects.length) return;
    setActiveSlug(undefined);
    selectionCallback.current?.(undefined);
    map.closePopup();
    if (projects.length === 1 && projects[0]) {
      map.setView([projects[0].coordinates.lat, projects[0].coordinates.lng], 9);
    } else {
      map.fitBounds(
        projects.map((p) => [p.coordinates.lat, p.coordinates.lng] as [number, number]),
        { padding: [60, 60], maxZoom: 9 },
      );
    }
    for (const marker of Object.values(markersRef.current)) {
      marker.getElement()?.classList.remove('is-selected');
    }
  }

  return (
    <div className={`project-map-wrapper ${className}`}>
      <div className="project-map-header">
        <div className="project-map-title">
          <Compass size={18} />
          <span>
            {singleProjectMode
              ? 'Project Geographic Location'
              : 'Interactive Project Portfolio Map — Ethiopia'}
          </span>
        </div>
        <button type="button" onClick={resetView} className="project-map-btn">
          <RotateCcw size={14} />
          Reset View
        </button>
      </div>

      {!singleProjectMode && projects.length > 1 && (
        <div className="project-map-tabs" aria-label="Select a project on the map">
          <button
            type="button"
            className={`project-map-tab ${!activeSlug ? 'is-active' : ''}`}
            aria-pressed={!activeSlug}
            onClick={resetView}
          >
            All Ethiopia ({projects.length})
          </button>
          {projects.map((project) => (
            <button
              key={project.slug}
              type="button"
              className={`project-map-tab ${activeSlug === project.slug ? 'is-active' : ''}`}
              aria-pressed={activeSlug === project.slug}
              onClick={() => {
                setActiveSlug(project.slug);
                selectionCallback.current?.(project.slug);
              }}
            >
              <span className="tab-index">{project.index}</span>
              <span className="tab-title">{project.title.split(',')[0]}</span>
            </button>
          ))}
        </div>
      )}

      <div className={`project-map-stage ${!singleProjectMode && active ? 'has-selection' : ''}`}>
        <div
          ref={containerRef}
          className="project-map-canvas"
          role="region"
          aria-label="Project locations map"
          style={{ height }}
        />
        {!ready && (
          <div className="project-map-loading" role="status">
            <MapPin size={28} />
            <p>
              {failed
                ? 'The map could not load. Select a project above to view its location details.'
                : 'Loading interactive project map...'}
            </p>
          </div>
        )}
        {!singleProjectMode && active && (
          <aside className="project-map-drawer" aria-label="Selected project details" aria-live="polite">
            <div className="map-drawer-top">
              <span className="eyebrow">Project {active.index}</span>
              <button type="button" aria-label="Close project map details" onClick={resetView}>
                <X size={18} />
              </button>
            </div>
            <img
              src={active.heroImage.src}
              alt={active.heroImage.alt}
              width={400}
              height={250}
              loading="lazy"
            />
            <span className="project-map-drawer-status">{active.status}</span>
            <h3>{active.title}</h3>
            <p className="map-drawer-location">
              <MapPin size={16} />
              {active.location}
            </p>
            <p>{active.summary}</p>
            <small>{active.coordinates.precision}</small>
            <Button asChild variant="brand">
              <Link to="/projects/$slug" params={{ slug: active.slug }}>
                View Project Details <ArrowUpRight size={16} />
              </Link>
            </Button>
          </aside>
        )}
      </div>

      <div className="project-map-footer">
        <div className="precision-info">
          <Info size={16} />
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
