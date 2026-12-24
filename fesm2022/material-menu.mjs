import * as i0 from '@angular/core';
import { Component, input, viewChild } from '@angular/core';
import * as i3 from '@angular/material/icon';
import { MatIconModule } from '@angular/material/icon';
import * as i2 from '@angular/material/menu';
import { MatMenuModule, MatMenu } from '@angular/material/menu';
import * as i1 from '@angular/material/button';
import { MatButtonModule } from '@angular/material/button';

class MenuIconsExample {
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.2",
    ngImport: i0,
    type: MenuIconsExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.2",
    type: MenuIconsExample,
    isStandalone: true,
    selector: "menu-icons-example",
    ngImport: i0,
    template: "<button matIconButton [matMenuTriggerFor]=\"menu\" aria-label=\"Example icon-button with a menu\">\n  <mat-icon>more_vert</mat-icon>\n</button>\n<mat-menu #menu=\"matMenu\">\n  <button mat-menu-item>\n    <mat-icon>dialpad</mat-icon>\n    <span>Redial</span>\n  </button>\n  <button mat-menu-item disabled>\n    <mat-icon>voicemail</mat-icon>\n    <span>Check voice mail</span>\n  </button>\n  <button mat-menu-item>\n    <mat-icon>notifications_off</mat-icon>\n    <span>Disable alerts</span>\n  </button>\n</mat-menu>\n",
    dependencies: [{
      kind: "ngmodule",
      type: MatButtonModule
    }, {
      kind: "component",
      type: i1.MatIconButton,
      selector: "button[mat-icon-button], a[mat-icon-button], button[matIconButton], a[matIconButton]",
      exportAs: ["matButton", "matAnchor"]
    }, {
      kind: "ngmodule",
      type: MatMenuModule
    }, {
      kind: "component",
      type: i2.MatMenu,
      selector: "mat-menu",
      inputs: ["backdropClass", "aria-label", "aria-labelledby", "aria-describedby", "xPosition", "yPosition", "overlapTrigger", "hasBackdrop", "class", "classList"],
      outputs: ["closed", "close"],
      exportAs: ["matMenu"]
    }, {
      kind: "component",
      type: i2.MatMenuItem,
      selector: "[mat-menu-item]",
      inputs: ["role", "disabled", "disabledInteractive", "disableRipple"],
      exportAs: ["matMenuItem"]
    }, {
      kind: "directive",
      type: i2.MatMenuTrigger,
      selector: "[mat-menu-trigger-for], [matMenuTriggerFor]",
      inputs: ["mat-menu-trigger-for", "matMenuTriggerFor", "matMenuTriggerData", "matMenuTriggerRestoreFocus"],
      outputs: ["menuOpened", "onMenuOpen", "menuClosed", "onMenuClose"],
      exportAs: ["matMenuTrigger"]
    }, {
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
  type: MenuIconsExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'menu-icons-example',
      imports: [MatButtonModule, MatMenuModule, MatIconModule],
      template: "<button matIconButton [matMenuTriggerFor]=\"menu\" aria-label=\"Example icon-button with a menu\">\n  <mat-icon>more_vert</mat-icon>\n</button>\n<mat-menu #menu=\"matMenu\">\n  <button mat-menu-item>\n    <mat-icon>dialpad</mat-icon>\n    <span>Redial</span>\n  </button>\n  <button mat-menu-item disabled>\n    <mat-icon>voicemail</mat-icon>\n    <span>Check voice mail</span>\n  </button>\n  <button mat-menu-item>\n    <mat-icon>notifications_off</mat-icon>\n    <span>Disable alerts</span>\n  </button>\n</mat-menu>\n"
    }]
  }]
});

class MenuOverviewExample {
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.2",
    ngImport: i0,
    type: MenuOverviewExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.2",
    type: MenuOverviewExample,
    isStandalone: true,
    selector: "menu-overview-example",
    ngImport: i0,
    template: "<!-- #docregion mat-menu-trigger-for -->\n<button matButton [matMenuTriggerFor]=\"menu\">Menu</button>\n<!-- #enddocregion mat-menu-trigger-for -->\n<mat-menu #menu=\"matMenu\">\n  <button mat-menu-item>Item 1</button>\n  <button mat-menu-item>Item 2</button>\n</mat-menu>\n",
    dependencies: [{
      kind: "ngmodule",
      type: MatButtonModule
    }, {
      kind: "component",
      type: i1.MatButton,
      selector: "    button[matButton], a[matButton], button[mat-button], button[mat-raised-button],    button[mat-flat-button], button[mat-stroked-button], a[mat-button], a[mat-raised-button],    a[mat-flat-button], a[mat-stroked-button]  ",
      inputs: ["matButton"],
      exportAs: ["matButton", "matAnchor"]
    }, {
      kind: "ngmodule",
      type: MatMenuModule
    }, {
      kind: "component",
      type: i2.MatMenu,
      selector: "mat-menu",
      inputs: ["backdropClass", "aria-label", "aria-labelledby", "aria-describedby", "xPosition", "yPosition", "overlapTrigger", "hasBackdrop", "class", "classList"],
      outputs: ["closed", "close"],
      exportAs: ["matMenu"]
    }, {
      kind: "component",
      type: i2.MatMenuItem,
      selector: "[mat-menu-item]",
      inputs: ["role", "disabled", "disabledInteractive", "disableRipple"],
      exportAs: ["matMenuItem"]
    }, {
      kind: "directive",
      type: i2.MatMenuTrigger,
      selector: "[mat-menu-trigger-for], [matMenuTriggerFor]",
      inputs: ["mat-menu-trigger-for", "matMenuTriggerFor", "matMenuTriggerData", "matMenuTriggerRestoreFocus"],
      outputs: ["menuOpened", "onMenuOpen", "menuClosed", "onMenuClose"],
      exportAs: ["matMenuTrigger"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.2",
  ngImport: i0,
  type: MenuOverviewExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'menu-overview-example',
      imports: [MatButtonModule, MatMenuModule],
      template: "<!-- #docregion mat-menu-trigger-for -->\n<button matButton [matMenuTriggerFor]=\"menu\">Menu</button>\n<!-- #enddocregion mat-menu-trigger-for -->\n<mat-menu #menu=\"matMenu\">\n  <button mat-menu-item>Item 1</button>\n  <button mat-menu-item>Item 2</button>\n</mat-menu>\n"
    }]
  }]
});

class MenuPositionExample {
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.2",
    ngImport: i0,
    type: MenuPositionExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.2",
    type: MenuPositionExample,
    isStandalone: true,
    selector: "menu-position-example",
    ngImport: i0,
    template: "<button matButton [matMenuTriggerFor]=\"aboveMenu\">Above</button>\n<!-- #docregion menu-position -->\n<mat-menu #aboveMenu=\"matMenu\" yPosition=\"above\">\n<!-- #enddocregion menu-position -->\n  <button mat-menu-item>Item 1</button>\n  <button mat-menu-item>Item 2</button>\n</mat-menu>\n\n<button matButton [matMenuTriggerFor]=\"belowMenu\">Below</button>\n<mat-menu #belowMenu=\"matMenu\" yPosition=\"below\">\n  <button mat-menu-item>Item 1</button>\n  <button mat-menu-item>Item 2</button>\n</mat-menu>\n\n<button matButton [matMenuTriggerFor]=\"beforeMenu\">Before</button>\n<mat-menu #beforeMenu=\"matMenu\" xPosition=\"before\">\n  <button mat-menu-item>Item 1</button>\n  <button mat-menu-item>Item 2</button>\n</mat-menu>\n\n\n<button matButton [matMenuTriggerFor]=\"afterMenu\">After</button>\n<mat-menu #afterMenu=\"matMenu\" xPosition=\"after\">\n  <button mat-menu-item>Item 1</button>\n  <button mat-menu-item>Item 2</button>\n</mat-menu>\n",
    dependencies: [{
      kind: "ngmodule",
      type: MatButtonModule
    }, {
      kind: "component",
      type: i1.MatButton,
      selector: "    button[matButton], a[matButton], button[mat-button], button[mat-raised-button],    button[mat-flat-button], button[mat-stroked-button], a[mat-button], a[mat-raised-button],    a[mat-flat-button], a[mat-stroked-button]  ",
      inputs: ["matButton"],
      exportAs: ["matButton", "matAnchor"]
    }, {
      kind: "ngmodule",
      type: MatMenuModule
    }, {
      kind: "component",
      type: i2.MatMenu,
      selector: "mat-menu",
      inputs: ["backdropClass", "aria-label", "aria-labelledby", "aria-describedby", "xPosition", "yPosition", "overlapTrigger", "hasBackdrop", "class", "classList"],
      outputs: ["closed", "close"],
      exportAs: ["matMenu"]
    }, {
      kind: "component",
      type: i2.MatMenuItem,
      selector: "[mat-menu-item]",
      inputs: ["role", "disabled", "disabledInteractive", "disableRipple"],
      exportAs: ["matMenuItem"]
    }, {
      kind: "directive",
      type: i2.MatMenuTrigger,
      selector: "[mat-menu-trigger-for], [matMenuTriggerFor]",
      inputs: ["mat-menu-trigger-for", "matMenuTriggerFor", "matMenuTriggerData", "matMenuTriggerRestoreFocus"],
      outputs: ["menuOpened", "onMenuOpen", "menuClosed", "onMenuClose"],
      exportAs: ["matMenuTrigger"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.2",
  ngImport: i0,
  type: MenuPositionExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'menu-position-example',
      imports: [MatButtonModule, MatMenuModule],
      template: "<button matButton [matMenuTriggerFor]=\"aboveMenu\">Above</button>\n<!-- #docregion menu-position -->\n<mat-menu #aboveMenu=\"matMenu\" yPosition=\"above\">\n<!-- #enddocregion menu-position -->\n  <button mat-menu-item>Item 1</button>\n  <button mat-menu-item>Item 2</button>\n</mat-menu>\n\n<button matButton [matMenuTriggerFor]=\"belowMenu\">Below</button>\n<mat-menu #belowMenu=\"matMenu\" yPosition=\"below\">\n  <button mat-menu-item>Item 1</button>\n  <button mat-menu-item>Item 2</button>\n</mat-menu>\n\n<button matButton [matMenuTriggerFor]=\"beforeMenu\">Before</button>\n<mat-menu #beforeMenu=\"matMenu\" xPosition=\"before\">\n  <button mat-menu-item>Item 1</button>\n  <button mat-menu-item>Item 2</button>\n</mat-menu>\n\n\n<button matButton [matMenuTriggerFor]=\"afterMenu\">After</button>\n<mat-menu #afterMenu=\"matMenu\" xPosition=\"after\">\n  <button mat-menu-item>Item 1</button>\n  <button mat-menu-item>Item 2</button>\n</mat-menu>\n"
    }]
  }]
});

class MenuNestedExample {
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.2",
    ngImport: i0,
    type: MenuNestedExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.2",
    type: MenuNestedExample,
    isStandalone: true,
    selector: "menu-nested-example",
    ngImport: i0,
    template: "<button matButton [matMenuTriggerFor]=\"animals\">Animal index</button>\n<!-- #docregion sub-menu -->\n<mat-menu #animals=\"matMenu\">\n  <button mat-menu-item [matMenuTriggerFor]=\"vertebrates\">Vertebrates</button>\n  <button mat-menu-item [matMenuTriggerFor]=\"invertebrates\">Invertebrates</button>\n</mat-menu>\n\n<mat-menu #vertebrates=\"matMenu\">\n  <button mat-menu-item [matMenuTriggerFor]=\"fish\">Fishes</button>\n  <button mat-menu-item [matMenuTriggerFor]=\"amphibians\">Amphibians</button>\n  <button mat-menu-item [matMenuTriggerFor]=\"reptiles\">Reptiles</button>\n  <button mat-menu-item>Birds</button>\n  <button mat-menu-item>Mammals</button>\n</mat-menu>\n<!-- #enddocregion sub-menu -->\n\n<mat-menu #invertebrates=\"matMenu\">\n  <button mat-menu-item>Insects</button>\n  <button mat-menu-item>Molluscs</button>\n  <button mat-menu-item>Crustaceans</button>\n  <button mat-menu-item>Corals</button>\n  <button mat-menu-item>Arachnids</button>\n  <button mat-menu-item>Velvet worms</button>\n  <button mat-menu-item>Horseshoe crabs</button>\n</mat-menu>\n\n<mat-menu #fish=\"matMenu\">\n  <button mat-menu-item>Baikal oilfish</button>\n  <button mat-menu-item>Bala shark</button>\n  <button mat-menu-item>Ballan wrasse</button>\n  <button mat-menu-item>Bamboo shark</button>\n  <button mat-menu-item>Banded killifish</button>\n</mat-menu>\n\n<mat-menu #amphibians=\"matMenu\">\n  <button mat-menu-item>Sonoran desert toad</button>\n  <button mat-menu-item>Western toad</button>\n  <button mat-menu-item>Arroyo toad</button>\n  <button mat-menu-item>Yosemite toad</button>\n</mat-menu>\n\n<mat-menu #reptiles=\"matMenu\">\n  <button mat-menu-item>Banded Day Gecko</button>\n  <button mat-menu-item>Banded Gila Monster</button>\n  <button mat-menu-item>Black Tree Monitor</button>\n  <button mat-menu-item>Blue Spiny Lizard</button>\n  <button mat-menu-item disabled>Velociraptor</button>\n</mat-menu>\n",
    dependencies: [{
      kind: "ngmodule",
      type: MatButtonModule
    }, {
      kind: "component",
      type: i1.MatButton,
      selector: "    button[matButton], a[matButton], button[mat-button], button[mat-raised-button],    button[mat-flat-button], button[mat-stroked-button], a[mat-button], a[mat-raised-button],    a[mat-flat-button], a[mat-stroked-button]  ",
      inputs: ["matButton"],
      exportAs: ["matButton", "matAnchor"]
    }, {
      kind: "ngmodule",
      type: MatMenuModule
    }, {
      kind: "component",
      type: i2.MatMenu,
      selector: "mat-menu",
      inputs: ["backdropClass", "aria-label", "aria-labelledby", "aria-describedby", "xPosition", "yPosition", "overlapTrigger", "hasBackdrop", "class", "classList"],
      outputs: ["closed", "close"],
      exportAs: ["matMenu"]
    }, {
      kind: "component",
      type: i2.MatMenuItem,
      selector: "[mat-menu-item]",
      inputs: ["role", "disabled", "disabledInteractive", "disableRipple"],
      exportAs: ["matMenuItem"]
    }, {
      kind: "directive",
      type: i2.MatMenuTrigger,
      selector: "[mat-menu-trigger-for], [matMenuTriggerFor]",
      inputs: ["mat-menu-trigger-for", "matMenuTriggerFor", "matMenuTriggerData", "matMenuTriggerRestoreFocus"],
      outputs: ["menuOpened", "onMenuOpen", "menuClosed", "onMenuClose"],
      exportAs: ["matMenuTrigger"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.2",
  ngImport: i0,
  type: MenuNestedExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'menu-nested-example',
      imports: [MatButtonModule, MatMenuModule],
      template: "<button matButton [matMenuTriggerFor]=\"animals\">Animal index</button>\n<!-- #docregion sub-menu -->\n<mat-menu #animals=\"matMenu\">\n  <button mat-menu-item [matMenuTriggerFor]=\"vertebrates\">Vertebrates</button>\n  <button mat-menu-item [matMenuTriggerFor]=\"invertebrates\">Invertebrates</button>\n</mat-menu>\n\n<mat-menu #vertebrates=\"matMenu\">\n  <button mat-menu-item [matMenuTriggerFor]=\"fish\">Fishes</button>\n  <button mat-menu-item [matMenuTriggerFor]=\"amphibians\">Amphibians</button>\n  <button mat-menu-item [matMenuTriggerFor]=\"reptiles\">Reptiles</button>\n  <button mat-menu-item>Birds</button>\n  <button mat-menu-item>Mammals</button>\n</mat-menu>\n<!-- #enddocregion sub-menu -->\n\n<mat-menu #invertebrates=\"matMenu\">\n  <button mat-menu-item>Insects</button>\n  <button mat-menu-item>Molluscs</button>\n  <button mat-menu-item>Crustaceans</button>\n  <button mat-menu-item>Corals</button>\n  <button mat-menu-item>Arachnids</button>\n  <button mat-menu-item>Velvet worms</button>\n  <button mat-menu-item>Horseshoe crabs</button>\n</mat-menu>\n\n<mat-menu #fish=\"matMenu\">\n  <button mat-menu-item>Baikal oilfish</button>\n  <button mat-menu-item>Bala shark</button>\n  <button mat-menu-item>Ballan wrasse</button>\n  <button mat-menu-item>Bamboo shark</button>\n  <button mat-menu-item>Banded killifish</button>\n</mat-menu>\n\n<mat-menu #amphibians=\"matMenu\">\n  <button mat-menu-item>Sonoran desert toad</button>\n  <button mat-menu-item>Western toad</button>\n  <button mat-menu-item>Arroyo toad</button>\n  <button mat-menu-item>Yosemite toad</button>\n</mat-menu>\n\n<mat-menu #reptiles=\"matMenu\">\n  <button mat-menu-item>Banded Day Gecko</button>\n  <button mat-menu-item>Banded Gila Monster</button>\n  <button mat-menu-item>Black Tree Monitor</button>\n  <button mat-menu-item>Blue Spiny Lizard</button>\n  <button mat-menu-item disabled>Velociraptor</button>\n</mat-menu>\n"
    }]
  }]
});

class DynamicMenu {
  nodes = input.required(...(ngDevMode ? [{
    debugName: "nodes"
  }] : []));
  menu = viewChild.required(MatMenu, ...(ngDevMode ? [{
    debugName: "menu"
  }] : []));
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.2",
    ngImport: i0,
    type: DynamicMenu,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "17.0.0",
    version: "22.4.0-next.2",
    type: DynamicMenu,
    isStandalone: true,
    selector: "dynamic-menu",
    inputs: {
      nodes: {
        classPropertyName: "nodes",
        publicName: "nodes",
        isSignal: true,
        isRequired: true,
        transformFunction: null
      }
    },
    viewQueries: [{
      propertyName: "menu",
      first: true,
      predicate: MatMenu,
      descendants: true,
      isSignal: true
    }],
    ngImport: i0,
    template: "<mat-menu>\n  @for (node of nodes(); track node) {\n    @if (node.children) {\n      <button mat-menu-item [disabled]=\"node.disabled\" [matMenuTriggerFor]=\"subMenu.menu()\">\n        {{node.label}}\n      </button>\n      <dynamic-menu #subMenu [nodes]=\"node.children\" />\n    } @else {\n      <button mat-menu-item [disabled]=\"node.disabled\">{{node.label}}</button>\n    }\n  }\n</mat-menu>\n",
    dependencies: [{
      kind: "component",
      type: DynamicMenu,
      selector: "dynamic-menu",
      inputs: ["nodes"]
    }, {
      kind: "ngmodule",
      type: MatMenuModule
    }, {
      kind: "component",
      type: i2.MatMenu,
      selector: "mat-menu",
      inputs: ["backdropClass", "aria-label", "aria-labelledby", "aria-describedby", "xPosition", "yPosition", "overlapTrigger", "hasBackdrop", "class", "classList"],
      outputs: ["closed", "close"],
      exportAs: ["matMenu"]
    }, {
      kind: "component",
      type: i2.MatMenuItem,
      selector: "[mat-menu-item]",
      inputs: ["role", "disabled", "disabledInteractive", "disableRipple"],
      exportAs: ["matMenuItem"]
    }, {
      kind: "directive",
      type: i2.MatMenuTrigger,
      selector: "[mat-menu-trigger-for], [matMenuTriggerFor]",
      inputs: ["mat-menu-trigger-for", "matMenuTriggerFor", "matMenuTriggerData", "matMenuTriggerRestoreFocus"],
      outputs: ["menuOpened", "onMenuOpen", "menuClosed", "onMenuClose"],
      exportAs: ["matMenuTrigger"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.2",
  ngImport: i0,
  type: DynamicMenu,
  decorators: [{
    type: Component,
    args: [{
      selector: 'dynamic-menu',
      imports: [MatMenuModule],
      template: "<mat-menu>\n  @for (node of nodes(); track node) {\n    @if (node.children) {\n      <button mat-menu-item [disabled]=\"node.disabled\" [matMenuTriggerFor]=\"subMenu.menu()\">\n        {{node.label}}\n      </button>\n      <dynamic-menu #subMenu [nodes]=\"node.children\" />\n    } @else {\n      <button mat-menu-item [disabled]=\"node.disabled\">{{node.label}}</button>\n    }\n  }\n</mat-menu>\n"
    }]
  }],
  propDecorators: {
    nodes: [{
      type: i0.Input,
      args: [{
        isSignal: true,
        alias: "nodes",
        required: true
      }]
    }],
    menu: [{
      type: i0.ViewChild,
      args: [i0.forwardRef(() => MatMenu), {
        isSignal: true
      }]
    }]
  }
});
class MenuDynamicNestedExample {
  animals = [{
    label: 'Vertebrates',
    children: [{
      label: 'Fishes',
      children: [{
        label: 'Baikal oilfish'
      }, {
        label: 'Bala shark'
      }, {
        label: 'Ballan wrasse'
      }]
    }, {
      label: 'Reptiles',
      children: [{
        label: 'Banded Day Gecko'
      }, {
        label: 'Velociraptor',
        disabled: true
      }]
    }, {
      label: 'Birds'
    }, {
      label: 'Mammals'
    }]
  }, {
    label: 'Invertebrates',
    children: [{
      label: 'Insects'
    }, {
      label: 'Molluscs'
    }, {
      label: 'Crustaceans'
    }]
  }];
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.2",
    ngImport: i0,
    type: MenuDynamicNestedExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.2",
    type: MenuDynamicNestedExample,
    isStandalone: true,
    selector: "menu-dynamic-nested-example",
    ngImport: i0,
    template: "<button matButton [matMenuTriggerFor]=\"animalMenu.menu()\">Animal index</button>\n<dynamic-menu #animalMenu [nodes]=\"animals\" />\n",
    dependencies: [{
      kind: "component",
      type: DynamicMenu,
      selector: "dynamic-menu",
      inputs: ["nodes"]
    }, {
      kind: "ngmodule",
      type: MatButtonModule
    }, {
      kind: "component",
      type: i1.MatButton,
      selector: "    button[matButton], a[matButton], button[mat-button], button[mat-raised-button],    button[mat-flat-button], button[mat-stroked-button], a[mat-button], a[mat-raised-button],    a[mat-flat-button], a[mat-stroked-button]  ",
      inputs: ["matButton"],
      exportAs: ["matButton", "matAnchor"]
    }, {
      kind: "ngmodule",
      type: MatMenuModule
    }, {
      kind: "directive",
      type: i2.MatMenuTrigger,
      selector: "[mat-menu-trigger-for], [matMenuTriggerFor]",
      inputs: ["mat-menu-trigger-for", "matMenuTriggerFor", "matMenuTriggerData", "matMenuTriggerRestoreFocus"],
      outputs: ["menuOpened", "onMenuOpen", "menuClosed", "onMenuClose"],
      exportAs: ["matMenuTrigger"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.2",
  ngImport: i0,
  type: MenuDynamicNestedExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'menu-dynamic-nested-example',
      imports: [DynamicMenu, MatButtonModule, MatMenuModule],
      template: "<button matButton [matMenuTriggerFor]=\"animalMenu.menu()\">Animal index</button>\n<dynamic-menu #animalMenu [nodes]=\"animals\" />\n"
    }]
  }]
});

class MenuHarnessExample {
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.2",
    ngImport: i0,
    type: MenuHarnessExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.2",
    type: MenuHarnessExample,
    isStandalone: true,
    selector: "menu-harness-example",
    ngImport: i0,
    template: "<button type=\"button\" [matMenuTriggerFor]=\"settingsMenu\">Settings</button>\n<button type=\"button\" disabled [matMenuTriggerFor]=\"settingsMenu\">Disabled menu</button>\n\n<mat-menu #settingsMenu>\n  <menu mat-menu-item>Profile</menu>\n  <menu mat-menu-item>Account</menu>\n</mat-menu>\n",
    dependencies: [{
      kind: "ngmodule",
      type: MatMenuModule
    }, {
      kind: "component",
      type: i2.MatMenu,
      selector: "mat-menu",
      inputs: ["backdropClass", "aria-label", "aria-labelledby", "aria-describedby", "xPosition", "yPosition", "overlapTrigger", "hasBackdrop", "class", "classList"],
      outputs: ["closed", "close"],
      exportAs: ["matMenu"]
    }, {
      kind: "component",
      type: i2.MatMenuItem,
      selector: "[mat-menu-item]",
      inputs: ["role", "disabled", "disabledInteractive", "disableRipple"],
      exportAs: ["matMenuItem"]
    }, {
      kind: "directive",
      type: i2.MatMenuTrigger,
      selector: "[mat-menu-trigger-for], [matMenuTriggerFor]",
      inputs: ["mat-menu-trigger-for", "matMenuTriggerFor", "matMenuTriggerData", "matMenuTriggerRestoreFocus"],
      outputs: ["menuOpened", "onMenuOpen", "menuClosed", "onMenuClose"],
      exportAs: ["matMenuTrigger"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.2",
  ngImport: i0,
  type: MenuHarnessExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'menu-harness-example',
      imports: [MatMenuModule],
      template: "<button type=\"button\" [matMenuTriggerFor]=\"settingsMenu\">Settings</button>\n<button type=\"button\" disabled [matMenuTriggerFor]=\"settingsMenu\">Disabled menu</button>\n\n<mat-menu #settingsMenu>\n  <menu mat-menu-item>Profile</menu>\n  <menu mat-menu-item>Account</menu>\n</mat-menu>\n"
    }]
  }]
});

class ContextMenuExample {
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.2",
    ngImport: i0,
    type: ContextMenuExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.2",
    type: ContextMenuExample,
    isStandalone: true,
    selector: "context-menu-example",
    ngImport: i0,
    template: "<div class=\"example-context-menu-area\" [matContextMenuTriggerFor]=\"contextMenu\">\n  Right click here to trigger a context menu\n</div>\n\n<mat-menu #contextMenu>\n  <button mat-menu-item>\n    <mat-icon>content_cut</mat-icon>\n    Cut\n  </button>\n  <button mat-menu-item>\n    <mat-icon>content_copy</mat-icon>\n    Copy\n  </button>\n  <button mat-menu-item>\n    <mat-icon>content_paste</mat-icon>\n    Paste\n  </button>\n  <button mat-menu-item>\n    <mat-icon>print</mat-icon>\n    Print\n  </button>\n</mat-menu>\n",
    styles: [".example-context-menu-area {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n  height: 300px;\n  max-width: 300px;\n  border: dashed 1px;\n  text-align: center;\n  padding: 30px;\n  box-sizing: border-box;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatMenuModule
    }, {
      kind: "component",
      type: i2.MatMenu,
      selector: "mat-menu",
      inputs: ["backdropClass", "aria-label", "aria-labelledby", "aria-describedby", "xPosition", "yPosition", "overlapTrigger", "hasBackdrop", "class", "classList"],
      outputs: ["closed", "close"],
      exportAs: ["matMenu"]
    }, {
      kind: "component",
      type: i2.MatMenuItem,
      selector: "[mat-menu-item]",
      inputs: ["role", "disabled", "disabledInteractive", "disableRipple"],
      exportAs: ["matMenuItem"]
    }, {
      kind: "directive",
      type: i2.MatContextMenuTrigger,
      selector: "[matContextMenuTriggerFor]",
      inputs: ["matContextMenuTriggerFor", "matContextMenuTriggerData", "matContextMenuTriggerRestoreFocus", "matContextMenuTriggerDisabled"],
      outputs: ["menuOpened", "menuClosed"],
      exportAs: ["matContextMenuTrigger"]
    }, {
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
  type: ContextMenuExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'context-menu-example',
      imports: [MatMenuModule, MatIconModule],
      template: "<div class=\"example-context-menu-area\" [matContextMenuTriggerFor]=\"contextMenu\">\n  Right click here to trigger a context menu\n</div>\n\n<mat-menu #contextMenu>\n  <button mat-menu-item>\n    <mat-icon>content_cut</mat-icon>\n    Cut\n  </button>\n  <button mat-menu-item>\n    <mat-icon>content_copy</mat-icon>\n    Copy\n  </button>\n  <button mat-menu-item>\n    <mat-icon>content_paste</mat-icon>\n    Paste\n  </button>\n  <button mat-menu-item>\n    <mat-icon>print</mat-icon>\n    Print\n  </button>\n</mat-menu>\n",
      styles: [".example-context-menu-area {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n  height: 300px;\n  max-width: 300px;\n  border: dashed 1px;\n  text-align: center;\n  padding: 30px;\n  box-sizing: border-box;\n}\n"]
    }]
  }]
});

export { ContextMenuExample, MenuDynamicNestedExample, MenuHarnessExample, MenuIconsExample, MenuNestedExample, MenuOverviewExample, MenuPositionExample };
//# sourceMappingURL=material-menu.mjs.map
