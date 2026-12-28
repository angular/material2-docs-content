import * as i0 from '@angular/core';
import { Component, inject } from '@angular/core';
import * as i3 from '@angular/material/icon';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';

class IconOverviewExample {
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.2",
    ngImport: i0,
    type: IconOverviewExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.2",
    type: IconOverviewExample,
    isStandalone: true,
    selector: "icon-overview-example",
    ngImport: i0,
    template: "<div class=\"example-icon-row\">\n  <mat-icon aria-label=\"Example home icon\" fontIcon=\"home\"/>\n  <mat-icon aria-label=\"Example search icon\" fontIcon=\"search\"/>\n  <mat-icon aria-label=\"Example favorite icon\" fontIcon=\"favorite\"/>\n  <mat-icon aria-label=\"Example star icon\" fontIcon=\"star\"/>\n  <mat-icon aria-label=\"Example settings icon\" fontIcon=\"settings\"/>\n  <mat-icon aria-label=\"Example delete icon\" fontIcon=\"delete\"/>\n</div>\n\n<div class=\"example-icon-row\">\n  <mat-icon class=\"example-small-icon\" fontIcon=\"rocket_launch\"/>\n  <mat-icon fontIcon=\"rocket_launch\"/>\n  <mat-icon class=\"example-large-icon\" fontIcon=\"rocket_launch\"/>\n</div>\n\n<p>\n  Icons can also be placed <mat-icon inline fontIcon=\"auto_awesome\"/> inline,\n  in which case they scale with the surrounding text.\n</p>\n",
    styles: [".example-icon-row {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 16px;\n}\n\n.example-small-icon {\n  width: 18px;\n  height: 18px;\n  font-size: 18px;\n}\n\n.example-large-icon {\n  width: 48px;\n  height: 48px;\n  font-size: 48px;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatIconModule
    }, {
      kind: "component",
      type: i3.MatIcon,
      selector: "mat-icon",
      inputs: ["color", "inline", "svgIcon", "fontSet", "fontIcon"],
      exportAs: ["matIcon"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.2",
  ngImport: i0,
  type: IconOverviewExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'icon-overview-example',
      imports: [MatIconModule],
      template: "<div class=\"example-icon-row\">\n  <mat-icon aria-label=\"Example home icon\" fontIcon=\"home\"/>\n  <mat-icon aria-label=\"Example search icon\" fontIcon=\"search\"/>\n  <mat-icon aria-label=\"Example favorite icon\" fontIcon=\"favorite\"/>\n  <mat-icon aria-label=\"Example star icon\" fontIcon=\"star\"/>\n  <mat-icon aria-label=\"Example settings icon\" fontIcon=\"settings\"/>\n  <mat-icon aria-label=\"Example delete icon\" fontIcon=\"delete\"/>\n</div>\n\n<div class=\"example-icon-row\">\n  <mat-icon class=\"example-small-icon\" fontIcon=\"rocket_launch\"/>\n  <mat-icon fontIcon=\"rocket_launch\"/>\n  <mat-icon class=\"example-large-icon\" fontIcon=\"rocket_launch\"/>\n</div>\n\n<p>\n  Icons can also be placed <mat-icon inline fontIcon=\"auto_awesome\"/> inline,\n  in which case they scale with the surrounding text.\n</p>\n",
      styles: [".example-icon-row {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 16px;\n}\n\n.example-small-icon {\n  width: 18px;\n  height: 18px;\n  font-size: 18px;\n}\n\n.example-large-icon {\n  width: 48px;\n  height: 48px;\n  font-size: 48px;\n}\n"]
    }]
  }]
});

const THUMBUP_ICON = `
  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px">
    <path d="M0 0h24v24H0z" fill="none"/>
    <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.` + `44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5` + `1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-1.91l-.01-.01L23 10z"/>
  </svg>
`;
const THUMBDOWN_ICON = `
  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px">
    <path d="M0 0h24v24H0z" fill="none"/>
    <path d="M15 3H6c-.83 0-1.54.5-1.84 1.22l-3.02 7.05c-.09.23-.14.47-.14.73v1.91l.01.01L1 ` + `14c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L9.83 23l6.59-6.59c.36-.36.58-` + `.86.58-1.41V5c0-1.1-.9-2-2-2zm4 0v12h4V3h-4z"/>
  </svg>
`;
const HEART_ICON = `
  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px">
    <path d="M0 0h24v24H0z" fill="none"/>
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 ` + `4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 ` + `21.35z"/>
  </svg>
`;
const STAR_ICON = `
  <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px">
    <path d="M0 0h24v24H0z" fill="none"/>
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
  </svg>
`;
class IconSvgExample {
  constructor() {
    const iconRegistry = inject(MatIconRegistry);
    const sanitizer = inject(DomSanitizer);
    iconRegistry.addSvgIconLiteral('thumbs-up', sanitizer.bypassSecurityTrustHtml(THUMBUP_ICON));
    iconRegistry.addSvgIconLiteral('thumbs-down', sanitizer.bypassSecurityTrustHtml(THUMBDOWN_ICON));
    iconRegistry.addSvgIconLiteralInNamespace('reactions', 'heart', sanitizer.bypassSecurityTrustHtml(HEART_ICON));
    iconRegistry.addSvgIconLiteralInNamespace('reactions', 'star', sanitizer.bypassSecurityTrustHtml(STAR_ICON));
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.2",
    ngImport: i0,
    type: IconSvgExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.2",
    type: IconSvgExample,
    isStandalone: true,
    selector: "icon-svg-example",
    ngImport: i0,
    template: "<div class=\"example-icon-row\">\n  <mat-icon svgIcon=\"thumbs-up\" aria-label=\"Example thumbs up SVG icon\"/>\n  <mat-icon svgIcon=\"thumbs-down\" aria-label=\"Example thumbs down SVG icon\"/>\n  <mat-icon svgIcon=\"reactions:heart\" aria-label=\"Example heart SVG icon\"/>\n  <mat-icon svgIcon=\"reactions:star\" aria-label=\"Example star SVG icon\"/>\n</div>\n\n<div class=\"example-icon-row\">\n  <mat-icon class=\"example-large-icon example-heart-icon\" svgIcon=\"reactions:heart\"/>\n  <mat-icon class=\"example-large-icon example-star-icon\" svgIcon=\"reactions:star\"/>\n</div>\n",
    styles: [".example-icon-row {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 16px;\n}\n\n.example-large-icon {\n  width: 48px;\n  height: 48px;\n}\n\n.example-heart-icon {\n  color: var(--mat-sys-error);\n}\n\n.example-star-icon {\n  color: var(--mat-sys-tertiary);\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatIconModule
    }, {
      kind: "component",
      type: i3.MatIcon,
      selector: "mat-icon",
      inputs: ["color", "inline", "svgIcon", "fontSet", "fontIcon"],
      exportAs: ["matIcon"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.2",
  ngImport: i0,
  type: IconSvgExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'icon-svg-example',
      imports: [MatIconModule],
      template: "<div class=\"example-icon-row\">\n  <mat-icon svgIcon=\"thumbs-up\" aria-label=\"Example thumbs up SVG icon\"/>\n  <mat-icon svgIcon=\"thumbs-down\" aria-label=\"Example thumbs down SVG icon\"/>\n  <mat-icon svgIcon=\"reactions:heart\" aria-label=\"Example heart SVG icon\"/>\n  <mat-icon svgIcon=\"reactions:star\" aria-label=\"Example star SVG icon\"/>\n</div>\n\n<div class=\"example-icon-row\">\n  <mat-icon class=\"example-large-icon example-heart-icon\" svgIcon=\"reactions:heart\"/>\n  <mat-icon class=\"example-large-icon example-star-icon\" svgIcon=\"reactions:star\"/>\n</div>\n",
      styles: [".example-icon-row {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 16px;\n}\n\n.example-large-icon {\n  width: 48px;\n  height: 48px;\n}\n\n.example-heart-icon {\n  color: var(--mat-sys-error);\n}\n\n.example-star-icon {\n  color: var(--mat-sys-tertiary);\n}\n"]
    }]
  }],
  ctorParameters: () => []
});

class IconHarnessExample {
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.2",
    ngImport: i0,
    type: IconHarnessExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.2",
    type: IconHarnessExample,
    isStandalone: true,
    selector: "icon-harness-example",
    ngImport: i0,
    template: "<mat-icon fontSet=\"fontIcons\" fontIcon=\"fontIcon\" />\n<mat-icon svgIcon=\"svgIcons:svgIcon\" />\n<mat-icon inline>ligature_icon</mat-icon>\n<mat-icon fontIcon=\"ligature_icon_by_attribute\" />\n",
    dependencies: [{
      kind: "ngmodule",
      type: MatIconModule
    }, {
      kind: "component",
      type: i3.MatIcon,
      selector: "mat-icon",
      inputs: ["color", "inline", "svgIcon", "fontSet", "fontIcon"],
      exportAs: ["matIcon"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.2",
  ngImport: i0,
  type: IconHarnessExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'icon-harness-example',
      imports: [MatIconModule],
      template: "<mat-icon fontSet=\"fontIcons\" fontIcon=\"fontIcon\" />\n<mat-icon svgIcon=\"svgIcons:svgIcon\" />\n<mat-icon inline>ligature_icon</mat-icon>\n<mat-icon fontIcon=\"ligature_icon_by_attribute\" />\n"
    }]
  }]
});

export { IconHarnessExample, IconOverviewExample, IconSvgExample };
//# sourceMappingURL=material-icon.mjs.map
