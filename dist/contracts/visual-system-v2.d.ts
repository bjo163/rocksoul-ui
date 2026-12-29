export declare const visualSystemV2CompatibilityProjection: {
    schemaVersion: number;
    visualSystemVersion: number;
    status: string;
    authority: {
        repository: string;
        freezeIssue: number;
        foundationRelease: string;
        foundationCommit: string;
        contractPath: string;
    };
    compatibilityPolicy: string;
    layers: {
        moonwitness: string;
        rocksoul: string;
    };
    typographyRoles: string[];
    densityModes: string[];
    surfacePersonalities: string[];
    graphNodeIds: string[];
    graphEdgeIds: string[];
    chartIds: string[];
    lifecycleStatuses: string[];
};
export declare const visualSystemV2RuntimeIdentity: {
    readonly schemaVersion: number;
    readonly visualSystemVersion: number;
    readonly specificationStatus: string;
    readonly compatibilityPolicy: string;
    readonly authority: {
        repository: string;
        freezeIssue: number;
        foundationRelease: string;
        foundationCommit: string;
        contractPath: string;
    };
    readonly runtimeDelivery: {
        readonly repository: "bjo163/rocksoul-assets";
        readonly ref: "main";
        readonly commit: "fd6a545160312bfe4b3419d846961abbcd7bfabd";
        readonly acceptedMainCommit: "fd6a545160312bfe4b3419d846961abbcd7bfabd";
        readonly assetRelease: "1.7.0";
        readonly manifestSchemaVersion: 3;
        readonly applicationVersion: "v2";
        readonly repositoryAcceptance: "passed";
    };
};
export declare const visualSystemV2TypographyRoles: string[];
export declare const visualSystemV2DensityModes: string[];
export declare const visualSystemV2SurfacePersonalities: string[];
export declare const visualSystemV2GraphNodeIds: string[];
export declare const visualSystemV2GraphEdgeIds: string[];
export declare const visualSystemV2ChartIds: string[];
export declare const visualSystemV2LifecycleStatuses: string[];
export type VisualSystemV2TypographyRole = (typeof visualSystemV2TypographyRoles)[number];
export type VisualSystemV2DensityMode = (typeof visualSystemV2DensityModes)[number];
export type VisualSystemV2SurfacePersonality = (typeof visualSystemV2SurfacePersonalities)[number];
export type VisualSystemV2GraphNodeId = (typeof visualSystemV2GraphNodeIds)[number];
export type VisualSystemV2GraphEdgeId = (typeof visualSystemV2GraphEdgeIds)[number];
export type VisualSystemV2ChartId = (typeof visualSystemV2ChartIds)[number];
export type VisualSystemV2LifecycleStatus = (typeof visualSystemV2LifecycleStatuses)[number];
export declare function isVisualSystemV2TypographyRole(value: string): value is VisualSystemV2TypographyRole;
export declare function isVisualSystemV2DensityMode(value: string): value is VisualSystemV2DensityMode;
export declare function isVisualSystemV2SurfacePersonality(value: string): value is VisualSystemV2SurfacePersonality;
export declare function isVisualSystemV2GraphNodeId(value: string): value is VisualSystemV2GraphNodeId;
export declare function isVisualSystemV2GraphEdgeId(value: string): value is VisualSystemV2GraphEdgeId;
export declare function isVisualSystemV2ChartId(value: string): value is VisualSystemV2ChartId;
export declare function isVisualSystemV2LifecycleStatus(value: string): value is VisualSystemV2LifecycleStatus;
