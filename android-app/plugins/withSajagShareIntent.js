/**
 * Expo Config Plugin for SAJAG Android Share-to-Check & Network Security.
 *
 * - Registers ACTION_SEND and ACTION_SEND_MULTIPLE for text/plain on MainActivity.
 * - Sets android:allowBackup="false" and usesCleartextTraffic="false".
 * - Keeps exported="true" strictly limited to the launcher/share/deep-link MainActivity.
 */
function withSajagShareIntent(config) {
  // Note: When executed by `expo prebuild --platform android`, @expo/config-plugins
  // mutates AndroidManifest.xml and writes res/xml/network_security_config.xml.
  let withAndroidManifest;
  try {
    ({ withAndroidManifest } = require("@expo/config-plugins"));
  } catch {
    return config;
  }

  return withAndroidManifest(config, (modConfig) => {
    const manifest = modConfig.modResults;
    const application = manifest.manifest.application?.[0];
    if (!application) return modConfig;

    application.$["android:allowBackup"] = "false";
    application.$["android:usesCleartextTraffic"] = "false";

    const mainActivity = application.activity?.find((act) =>
      act.$["android:name"]?.endsWith("MainActivity"),
    );

    if (mainActivity) {
      mainActivity.$["android:launchMode"] = "singleTask";
      mainActivity["intent-filter"] = mainActivity["intent-filter"] || [];

      const shareSingle = {
        action: [{ $: { "android:name": "android.intent.action.SEND" } }],
        category: [{ $: { "android:name": "android.intent.category.DEFAULT" } }],
        data: [{ $: { "android:mimeType": "text/plain" } }],
      };

      const shareMultiple = {
        action: [
          { $: { "android:name": "android.intent.action.SEND_MULTIPLE" } },
        ],
        category: [{ $: { "android:name": "android.intent.category.DEFAULT" } }],
        data: [{ $: { "android:mimeType": "text/plain" } }],
      };

      mainActivity["intent-filter"].push(shareSingle, shareMultiple);
    }

    return modConfig;
  });
}

module.exports = withSajagShareIntent;
