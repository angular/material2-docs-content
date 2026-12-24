import * as i0 from '@angular/core';

/**
 * @title Menu with icons
 */
declare class MenuIconsExample {
    static ɵfac: i0.ɵɵFactoryDeclaration<MenuIconsExample, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MenuIconsExample, "menu-icons-example", never, {}, {}, never, never, true, never>;
}

/**
 * @title Basic menu
 */
declare class MenuOverviewExample {
    static ɵfac: i0.ɵɵFactoryDeclaration<MenuOverviewExample, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MenuOverviewExample, "menu-overview-example", never, {}, {}, never, never, true, never>;
}

/**
 * @title Menu positioning
 */
declare class MenuPositionExample {
    static ɵfac: i0.ɵɵFactoryDeclaration<MenuPositionExample, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MenuPositionExample, "menu-position-example", never, {}, {}, never, never, true, never>;
}

/**
 * @title Nested menu
 */
declare class MenuNestedExample {
    static ɵfac: i0.ɵɵFactoryDeclaration<MenuNestedExample, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MenuNestedExample, "menu-nested-example", never, {}, {}, never, never, true, never>;
}

/** Data describing a single menu item. Items with `children` open a sub-menu. */
interface MenuNode {
    label: string;
    disabled?: boolean;
    children?: MenuNode[];
}
/**
 * @title Nested menu using dynamic data
 */
declare class MenuDynamicNestedExample {
    readonly animals: MenuNode[];
    static ɵfac: i0.ɵɵFactoryDeclaration<MenuDynamicNestedExample, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MenuDynamicNestedExample, "menu-dynamic-nested-example", never, {}, {}, never, never, true, never>;
}

/**
 * @title Testing with MatMenuHarness
 */
declare class MenuHarnessExample {
    static ɵfac: i0.ɵɵFactoryDeclaration<MenuHarnessExample, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<MenuHarnessExample, "menu-harness-example", never, {}, {}, never, never, true, never>;
}

/**
 * @title Context menu
 */
declare class ContextMenuExample {
    static ɵfac: i0.ɵɵFactoryDeclaration<ContextMenuExample, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ContextMenuExample, "context-menu-example", never, {}, {}, never, never, true, never>;
}

export { ContextMenuExample, MenuDynamicNestedExample, MenuHarnessExample, MenuIconsExample, MenuNestedExample, MenuOverviewExample, MenuPositionExample };
