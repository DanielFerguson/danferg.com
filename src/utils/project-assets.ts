import airproxyScreenshot from "../assets/projects/airproxy/screenshot.webp";
import autofarmScreenshot from "../assets/projects/autofarm/screenshot.webp";
import balanceBoardScreenshot from "../assets/projects/balance-board/screenshot.webp";
import cadenceAppIcon from "../assets/projects/cadence/app-icon.webp";
import cadenceScreenshot from "../assets/projects/cadence/notch-active-reading.webp";
import cadenceIOSAppIcon from "../assets/projects/cadence-ios/app-icon.webp";
import cadenceIOSScreenshot from "../assets/projects/cadence-ios/screenshot.webp";
import chefScreenshot from "../assets/projects/chef/screenshot.png";
import communitiLabsScreenshot from "../assets/projects/communitilabs/screenshot.png";
import doTheyRepresentMeScreenshot from "../assets/projects/do-they-represent-me/screenshot.webp";
import fergusonLivestockScreenshot from "../assets/projects/ferguson-livestock/screenshot.webp";
import guardianScreenshot from "../assets/projects/guardian/screenshot.webp";
import hakeaFireScreenshot from "../assets/projects/hakea-fire/homestead-active-light.webp";
import helpingGroupScreenshot from "../assets/projects/helping-group/screenshot.webp";
import judgementRequiredScreenshot from "../assets/projects/judgement-required/screenshot.webp";
import landIndexScreenshot from "../assets/projects/land-index/screenshot.webp";
import matesMotivateScreenshot from "../assets/projects/mates-motivate/screenshot.webp";
import mochiAppIcon from "../assets/projects/mochi/app-icon.webp";
import mochiDarkScreenshot from "../assets/projects/mochi/workspace-dark.webp";
import mochiLightScreenshot from "../assets/projects/mochi/workspace-light.webp";
import murrayGreyAssociationAustraliaScreenshot from "../assets/projects/murray-grey-association-australia/screenshot.webp";
import observerScreenshot from "../assets/projects/observer/screenshot.webp";
import roomfulScreenshot from "../assets/projects/roomful/screenshot.png";
import simplexlScreenshot from "../assets/projects/simplexl/screenshot.webp";
import slipspireAppIcon from "../assets/projects/slipspire/app-icon.webp";
import slipspireScreenshot from "../assets/projects/slipspire/screenshot.webp";
import studListScreenshot from "../assets/projects/studlist/screenshot.webp";
import swinLeadScreenshot from "../assets/projects/swin-lead/screenshot.webp";
import tellTailScreenshot from "../assets/projects/telltail/screenshot.webp";
import waitAMinuteScreenshot from "../assets/projects/waitaminute/screenshot.webp";
import wpFlameScreenshot from "../assets/projects/wp-flame/screenshot.webp";
import yfocusScreenshot from "../assets/projects/yfocus/screenshot.webp";

export const projectScreenshots = {
  airproxy: airproxyScreenshot,
  autofarm: autofarmScreenshot,
  "balance-board": balanceBoardScreenshot,
  cadence: cadenceScreenshot,
  "cadence-ios": cadenceIOSScreenshot,
  chef: chefScreenshot,
  communitilabs: communitiLabsScreenshot,
  "do-they-represent-me": doTheyRepresentMeScreenshot,
  "ferguson-livestock": fergusonLivestockScreenshot,
  guardian: guardianScreenshot,
  "hakea-fire": hakeaFireScreenshot,
  "helping-group": helpingGroupScreenshot,
  "judgement-required": judgementRequiredScreenshot,
  "land-index": landIndexScreenshot,
  "mates-motivate": matesMotivateScreenshot,
  mochi: mochiDarkScreenshot,
  "murray-grey-association-australia": murrayGreyAssociationAustraliaScreenshot,
  observer: observerScreenshot,
  roomful: roomfulScreenshot,
  simplexl: simplexlScreenshot,
  slipspire: slipspireScreenshot,
  studlist: studListScreenshot,
  "swin-lead": swinLeadScreenshot,
  telltail: tellTailScreenshot,
  waitaminute: waitAMinuteScreenshot,
  "wp-flame": wpFlameScreenshot,
  yfocus: yfocusScreenshot,
};

export function getProjectScreenshot(key: string) {
  const screenshot = projectScreenshots[key as keyof typeof projectScreenshots];
  if (!screenshot) throw new Error(`Unknown project screenshot key: ${key}`);
  return screenshot;
}

export const projectThemedScreenshots = {
  mochi: {
    light: mochiLightScreenshot,
    dark: mochiDarkScreenshot,
  },
};

export function getProjectThemedScreenshots(key: string) {
  return (
    projectThemedScreenshots[key as keyof typeof projectThemedScreenshots] ??
    null
  );
}

export const projectAppIcons = {
  cadence: cadenceAppIcon,
  "cadence-ios": cadenceIOSAppIcon,
  mochi: mochiAppIcon,
  slipspire: slipspireAppIcon,
};

export function getProjectAppIcon(key: string) {
  const icon = projectAppIcons[key as keyof typeof projectAppIcons];
  if (!icon) throw new Error(`Unknown project app icon key: ${key}`);
  return icon;
}

export function getProjectStatus(project: {
  status?: string;
  appStore?: { live: boolean };
}) {
  return project.appStore?.live ? "Available on the App Store" : project.status;
}

export function getProjectExternalUrl(project: {
  externalLink?: string;
  externalUrl?: string;
}) {
  return project.externalLink || project.externalUrl || "";
}
