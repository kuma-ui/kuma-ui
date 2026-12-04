import { theme } from "@kuma-ui/sheet";
import { getUserTheme } from "@kuma-ui/webpack-plugin";

export function applyUserTheme(
  context: { addDependency(file: string): void },
  config: string | undefined,
) {
  if (!config) return;
  // enable automatic rebuild for static theme props
  // <Box color={"colors.red.100"} />
  context.addDependency(config);
  const userTheme = getUserTheme(config);
  if (userTheme) {
    theme.setUserTheme(userTheme);
  }
}
