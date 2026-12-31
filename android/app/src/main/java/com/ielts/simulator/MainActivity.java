package com.ielts.simulator;

import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.Bridge;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.ProcessedRoute;
import com.getcapacitor.RouteProcessor;
import java.io.File;

public class MainActivity extends BridgeActivity {

    /**
     * Virtual path used by the web app for bundled media (audio, exam paper pages, images).
     * It is resolved against the live-update bundle first (if the file exists there) and
     * otherwise against the media shipped inside the APK's assets/public directory.
     *
     * This keeps over-the-air update zips small (~2 MB app shell) while the app remains
     * fully offline and still allows a future update to override or add a media file.
     */
    private static final String BUNDLED_PREFIX = "/__bundled/";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
    }

    @Override
    protected void load() {
        bridgeBuilder.setRouteProcessor(new RouteProcessor() {
            @Override
            public ProcessedRoute process(String indexBasePath, String path) {
                ProcessedRoute route = new ProcessedRoute();
                Bridge currentBridge = getBridge();
                String serverBase = currentBridge != null ? currentBridge.getServerBasePath() : null;
                if (serverBase == null || serverBase.isEmpty()) {
                    serverBase = Bridge.DEFAULT_WEB_ASSET_DIR;
                }
                boolean servingBundledAssets = Bridge.DEFAULT_WEB_ASSET_DIR.equals(serverBase);

                // Capacitor's WebViewLocalServer calls the processor with a non-empty first
                // argument only for the start page (/ or an extension-less html5 route). In that
                // case the returned path is opened directly (no asset-dir prefix is added), so it
                // must be the real asset or file path.
                boolean directIndexRequest = indexBasePath != null && !indexBasePath.isEmpty();
                if (directIndexRequest) {
                    route.setAsset(servingBundledAssets);
                    route.setIgnoreAssetPath(false);
                    route.setPath(servingBundledAssets ? Bridge.DEFAULT_WEB_ASSET_DIR + path : serverBase + path);
                    return route;
                }

                if (path != null && path.startsWith(BUNDLED_PREFIX)) {
                    String relative = path.substring(BUNDLED_PREFIX.length());

                    // 1. A live-update bundle may contain a newer copy of this media file.
                    if (!servingBundledAssets && !relative.contains("..") && !relative.startsWith("/")) {
                        try {
                            File baseDir = new File(serverBase).getCanonicalFile();
                            File candidate = new File(baseDir, relative).getCanonicalFile();
                            String basePath = baseDir.getPath();
                            boolean insideBundle =
                                candidate.getPath().equals(basePath) ||
                                candidate.getPath().startsWith(basePath + File.separator);
                            if (insideBundle && candidate.isFile()) {
                                route.setAsset(false);
                                route.setIgnoreAssetPath(false);
                                route.setPath(candidate.getPath());
                                return route;
                            }
                        } catch (Exception ignored) {
                            // Fall through to the APK-bundled copy.
                        }
                    }

                    // 2. Otherwise serve the copy bundled inside the APK (works offline, always available).
                    String safeRelative = relative.startsWith("/") ? relative.substring(1) : relative;
                    route.setAsset(true);
                    route.setIgnoreAssetPath(true);
                    route.setPath(Bridge.DEFAULT_WEB_ASSET_DIR + "/" + safeRelative);
                    return route;
                }

                // Normal app-shell request (index.html, JS, CSS, fonts, favicon, ...).
                route.setAsset(servingBundledAssets);
                route.setIgnoreAssetPath(false);
                route.setPath(servingBundledAssets ? path : serverBase + path);
                return route;
            }
        });
        super.load();
    }
}
