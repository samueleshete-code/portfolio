export {
  allModuleManifests,
  modulePageLoaders,
  type ModuleManifest,
  type ModulePage
} from "./generated/module-registry";

import { allModuleManifests } from "./generated/module-registry";

export function getModuleManifest(moduleId: string) {
  return allModuleManifests.find((manifest) => manifest.id === moduleId);
}
