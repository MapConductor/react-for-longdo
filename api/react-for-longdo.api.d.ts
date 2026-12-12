import { LongdoViewStateInterface } from '@mapconductor/js-for-longdo';
export { LongdoConfig, LongdoDesign, LongdoMapDesignType, LongdoProvider, LongdoViewController, ZoomAltitudeConverter, loadLongdo } from '@mapconductor/js-for-longdo';
import React from 'react';
import { MapViewBaseProps, GeoRectBounds, MarkerTilingOptions, PolylineTilingOptions, CircleTilingOptions } from '@mapconductor/js-sdk-core';
export { useLongdoViewState } from './state.js';
export { LongdoViewState, LongdoViewStateInterface } from '@mapconductor/js-for-longdo/state';

interface LongdoMapViewProps extends MapViewBaseProps<LongdoViewStateInterface> {
    maxZoom?: number;
    minZoom?: number;
    /** Restricts panning/zooming so the viewport cannot leave this rectangle. */
    restrictBounds?: GeoRectBounds;
    containerStyle?: React.CSSProperties;
    onError?: (error: Error) => void;
    children?: React.ReactNode;
    markerTilingOptions?: MarkerTilingOptions;
    /**
     * When to draw polylines as raster tiles ({@link PolylineTilingOptions.Default} if omitted).
     * Read when the map is created; a later value applies from the next time the polylines are
     * handed to the map.
     */
    polylineTilingOptions?: PolylineTilingOptions;
    /**
     * When to draw circles as raster tiles ({@link CircleTilingOptions.Default} if omitted).
     * Read when the map is created; a later value applies from the next time the circles are
     * handed to the map.
     */
    circleTilingOptions?: CircleTilingOptions;
}
declare function LongdoMapView(props: LongdoMapViewProps): React.JSX.Element;
declare function LongdoMapView2D(props: LongdoMapViewProps): React.JSX.Element;

export { LongdoMapView, LongdoMapView2D };
export type { LongdoMapViewProps };
