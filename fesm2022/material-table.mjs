import * as i0 from '@angular/core';
import { Component, viewChild, signal, resource, computed, ViewChild, inject, input, forwardRef, ContentChild, ContentChildren } from '@angular/core';
import * as i1 from '@angular/material/table';
import { MatTableModule, MatTableDataSource, MatTable, MatNoDataRow, MatHeaderRowDef, MatRowDef, MatColumnDef } from '@angular/material/table';
import * as i1$1 from '@angular/material/button';
import { MatButtonModule } from '@angular/material/button';
import * as i3 from '@angular/material/icon';
import { MatIconModule } from '@angular/material/icon';
import * as i2 from '@angular/material/input';
import { MatInputModule } from '@angular/material/input';
import * as i1$2 from '@angular/material/form-field';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CurrencyPipe, DatePipe, DecimalPipe } from '@angular/common';
import * as i1$5 from '@angular/material/paginator';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import * as i1$4 from '@angular/material/sort';
import { MatSort, MatSortModule } from '@angular/material/sort';
import * as i1$3 from '@angular/material/progress-spinner';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { SelectionModel, DataSource } from '@angular/cdk/collections';
import * as i2$1 from '@angular/material/checkbox';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import * as i1$6 from '@angular/material/button-toggle';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { moveItemInArray, CdkDropList, CdkDrag } from '@angular/cdk/drag-drop';
import * as i5 from '@angular/material/core';
import { MatRippleModule } from '@angular/material/core';
import { ReplaySubject } from 'rxjs';
import * as i1$7 from '@angular/cdk/scrolling';
import { ScrollingModule } from '@angular/cdk/scrolling';

const ELEMENT_DATA$q = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H'
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He'
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li'
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be'
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B'
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C'
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N'
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O'
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F'
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne'
}];
class TableFlexBasicExample {
  displayedColumns = ['position', 'name', 'weight', 'symbol'];
  dataSource = ELEMENT_DATA$q;
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableFlexBasicExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableFlexBasicExample,
    isStandalone: true,
    selector: "table-flex-basic-example",
    ngImport: i0,
    template: "<mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2\">\n  <!-- Position Column -->\n  <ng-container matColumnDef=\"position\">\n    <mat-header-cell *matHeaderCellDef> No. </mat-header-cell>\n    <mat-cell *matCellDef=\"let element\"> {{element.position}} </mat-cell>\n  </ng-container>\n\n  <!-- Name Column -->\n  <ng-container matColumnDef=\"name\">\n    <mat-header-cell *matHeaderCellDef> Name </mat-header-cell>\n    <mat-cell *matCellDef=\"let element\"> {{element.name}} </mat-cell>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"weight\">\n    <mat-header-cell *matHeaderCellDef> Weight </mat-header-cell>\n    <mat-cell *matCellDef=\"let element\"> {{element.weight}} </mat-cell>\n  </ng-container>\n\n  <!-- Symbol Column -->\n  <ng-container matColumnDef=\"symbol\">\n    <mat-header-cell *matHeaderCellDef> Symbol </mat-header-cell>\n    <mat-cell *matCellDef=\"let element\"> {{element.symbol}} </mat-cell>\n  </ng-container>\n\n  <mat-header-row *matHeaderRowDef=\"displayedColumns\"></mat-header-row>\n  <mat-row *matRowDef=\"let row; columns: displayedColumns;\"></mat-row>\n</mat-table>\n",
    styles: ["table {\n  width: 100%;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableFlexBasicExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-flex-basic-example',
      imports: [MatTableModule],
      template: "<mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2\">\n  <!-- Position Column -->\n  <ng-container matColumnDef=\"position\">\n    <mat-header-cell *matHeaderCellDef> No. </mat-header-cell>\n    <mat-cell *matCellDef=\"let element\"> {{element.position}} </mat-cell>\n  </ng-container>\n\n  <!-- Name Column -->\n  <ng-container matColumnDef=\"name\">\n    <mat-header-cell *matHeaderCellDef> Name </mat-header-cell>\n    <mat-cell *matCellDef=\"let element\"> {{element.name}} </mat-cell>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"weight\">\n    <mat-header-cell *matHeaderCellDef> Weight </mat-header-cell>\n    <mat-cell *matCellDef=\"let element\"> {{element.weight}} </mat-cell>\n  </ng-container>\n\n  <!-- Symbol Column -->\n  <ng-container matColumnDef=\"symbol\">\n    <mat-header-cell *matHeaderCellDef> Symbol </mat-header-cell>\n    <mat-cell *matCellDef=\"let element\"> {{element.symbol}} </mat-cell>\n  </ng-container>\n\n  <mat-header-row *matHeaderRowDef=\"displayedColumns\"></mat-header-row>\n  <mat-row *matRowDef=\"let row; columns: displayedColumns;\"></mat-row>\n</mat-table>\n",
      styles: ["table {\n  width: 100%;\n}\n"]
    }]
  }]
});

const ELEMENT_DATA$p = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H'
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He'
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li'
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be'
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B'
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C'
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N'
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O'
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F'
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne'
}];
class TableBasicExample {
  displayedColumns = ['position', 'name', 'weight', 'symbol'];
  dataSource = ELEMENT_DATA$p;
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableBasicExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableBasicExample,
    isStandalone: true,
    selector: "table-basic-example",
    ngImport: i0,
    template: "<table mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2\">\n\n  <!--- Note that these columns can be defined in any order.\n        The actual rendered columns are set as a property on the row definition\" -->\n\n  <!-- Position Column -->\n  <ng-container matColumnDef=\"position\">\n    <th mat-header-cell *matHeaderCellDef> No. </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n  </ng-container>\n\n  <!-- Name Column -->\n  <ng-container matColumnDef=\"name\">\n    <th mat-header-cell *matHeaderCellDef> Name </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"weight\">\n    <th mat-header-cell *matHeaderCellDef> Weight </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n  </ng-container>\n\n  <!-- Symbol Column -->\n  <ng-container matColumnDef=\"symbol\">\n    <th mat-header-cell *matHeaderCellDef> Symbol </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n</table>\n\n",
    styles: ["table {\n  width: 100%;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableBasicExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-basic-example',
      imports: [MatTableModule],
      template: "<table mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2\">\n\n  <!--- Note that these columns can be defined in any order.\n        The actual rendered columns are set as a property on the row definition\" -->\n\n  <!-- Position Column -->\n  <ng-container matColumnDef=\"position\">\n    <th mat-header-cell *matHeaderCellDef> No. </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n  </ng-container>\n\n  <!-- Name Column -->\n  <ng-container matColumnDef=\"name\">\n    <th mat-header-cell *matHeaderCellDef> Name </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"weight\">\n    <th mat-header-cell *matHeaderCellDef> Weight </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n  </ng-container>\n\n  <!-- Symbol Column -->\n  <ng-container matColumnDef=\"symbol\">\n    <th mat-header-cell *matHeaderCellDef> Symbol </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n</table>\n\n",
      styles: ["table {\n  width: 100%;\n}\n"]
    }]
  }]
});

const ISOTOPE_DATA = [{
  position: 1,
  element: 'Hydrogen',
  isotope: 'Protium',
  weight: 1.0078
}, {
  position: 2,
  element: 'Hydrogen',
  isotope: 'Deuterium',
  weight: 2.0141
}, {
  position: 3,
  element: 'Hydrogen',
  isotope: 'Tritium',
  weight: 3.016
}, {
  position: 4,
  element: 'Helium',
  isotope: 'Helium-3',
  weight: 3.016
}, {
  position: 5,
  element: 'Helium',
  isotope: 'Helium-4',
  weight: 4.0026
}];
class TableRowspanExample {
  displayedColumns = ['element', 'isotope', 'weight'];
  dataSource = ISOTOPE_DATA;
  spans = [];
  constructor() {
    this._cacheSpan('element', row => row.element);
  }
  _cacheSpan(key, accessor) {
    for (let i = 0; i < this.dataSource.length;) {
      const currentValue = accessor(this.dataSource[i]);
      let count = 1;
      for (let j = i + 1; j < this.dataSource.length; j++) {
        if (currentValue !== accessor(this.dataSource[j])) {
          break;
        }
        count++;
      }
      if (!this.spans[i]) {
        this.spans[i] = {};
      }
      this.spans[i][key] = count;
      i += count;
    }
  }
  getRowSpan(column, index) {
    return this.spans[index]?.[column];
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableRowspanExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableRowspanExample,
    isStandalone: true,
    selector: "table-rowspan-example",
    ngImport: i0,
    template: "<table mat-table [dataSource]=\"dataSource\" class=\"mat-elevation-z2\">\n\n  <!-- Element Column -->\n  <ng-container matColumnDef=\"element\">\n    <th mat-header-cell *matHeaderCellDef>Element</th>\n\n    <!-- Hide repeated cells and apply rowspan to the first occurrence. -->\n    <td\n      mat-cell\n      *matCellDef=\"let row; let i = index\"\n      [attr.rowspan]=\"getRowSpan('element', i)\"\n      [style.display]=\"getRowSpan('element', i) ? '' : 'none'\">\n      {{row.element}}\n    </td>\n  </ng-container>\n\n  <!-- Isotope Column -->\n  <ng-container matColumnDef=\"isotope\">\n    <th mat-header-cell *matHeaderCellDef>Isotope</th>\n\n    <td mat-cell *matCellDef=\"let row\">\n      {{row.isotope}}\n    </td>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"weight\">\n    <th mat-header-cell *matHeaderCellDef>Weight</th>\n\n    <td mat-cell *matCellDef=\"let row\">\n      {{row.weight}}\n    </td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n</table>\n",
    styles: ["table {\n  width: 100%;\n}\n\nth,\ntd {\n  vertical-align: top;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableRowspanExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-rowspan-example',
      imports: [MatTableModule],
      template: "<table mat-table [dataSource]=\"dataSource\" class=\"mat-elevation-z2\">\n\n  <!-- Element Column -->\n  <ng-container matColumnDef=\"element\">\n    <th mat-header-cell *matHeaderCellDef>Element</th>\n\n    <!-- Hide repeated cells and apply rowspan to the first occurrence. -->\n    <td\n      mat-cell\n      *matCellDef=\"let row; let i = index\"\n      [attr.rowspan]=\"getRowSpan('element', i)\"\n      [style.display]=\"getRowSpan('element', i) ? '' : 'none'\">\n      {{row.element}}\n    </td>\n  </ng-container>\n\n  <!-- Isotope Column -->\n  <ng-container matColumnDef=\"isotope\">\n    <th mat-header-cell *matHeaderCellDef>Isotope</th>\n\n    <td mat-cell *matCellDef=\"let row\">\n      {{row.isotope}}\n    </td>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"weight\">\n    <th mat-header-cell *matHeaderCellDef>Weight</th>\n\n    <td mat-cell *matCellDef=\"let row\">\n      {{row.weight}}\n    </td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n</table>\n",
      styles: ["table {\n  width: 100%;\n}\n\nth,\ntd {\n  vertical-align: top;\n}\n"]
    }]
  }],
  ctorParameters: () => []
});

const ELEMENT_DATA$o = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H'
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He'
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li'
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be'
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B'
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C'
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N'
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O'
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F'
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne'
}];
class TableDynamicColumnsExample {
  displayedColumns = ['name', 'weight', 'symbol', 'position'];
  columnsToDisplay = this.displayedColumns.slice();
  data = ELEMENT_DATA$o;
  addColumn() {
    const randomColumn = Math.floor(Math.random() * this.displayedColumns.length);
    this.columnsToDisplay.push(this.displayedColumns[randomColumn]);
  }
  removeColumn() {
    if (this.columnsToDisplay.length) {
      this.columnsToDisplay.pop();
    }
  }
  shuffle() {
    let currentIndex = this.columnsToDisplay.length;
    while (0 !== currentIndex) {
      let randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex -= 1;
      let temp = this.columnsToDisplay[currentIndex];
      this.columnsToDisplay[currentIndex] = this.columnsToDisplay[randomIndex];
      this.columnsToDisplay[randomIndex] = temp;
    }
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableDynamicColumnsExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "17.0.0",
    version: "22.4.0-next.1",
    type: TableDynamicColumnsExample,
    isStandalone: true,
    selector: "table-dynamic-columns-example",
    ngImport: i0,
    template: "<button matButton=\"elevated\" (click)=\"addColumn()\"> Add column </button>\n<button matButton=\"elevated\" (click)=\"removeColumn()\"> Remove column </button>\n<button matButton=\"elevated\" (click)=\"shuffle()\"> Shuffle </button>\n\n<table mat-table [dataSource]=\"data\" class=\"mat-shadow-2\">\n  @for (column of displayedColumns; track column) {\n    <ng-container [matColumnDef]=\"column\">\n      <th mat-header-cell *matHeaderCellDef> {{column}} </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element[column]}} </td>\n    </ng-container>\n  }\n\n  <tr mat-header-row *matHeaderRowDef=\"columnsToDisplay\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: columnsToDisplay;\"></tr>\n</table>\n",
    styles: ["table {\n  width: 100%;\n}\n\nbutton {\n  margin: 16px 8px;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatButtonModule
    }, {
      kind: "component",
      type: i1$1.MatButton,
      selector: "    button[matButton], a[matButton], button[mat-button], button[mat-raised-button],    button[mat-flat-button], button[mat-stroked-button], a[mat-button], a[mat-raised-button],    a[mat-flat-button], a[mat-stroked-button]  ",
      inputs: ["matButton"],
      exportAs: ["matButton", "matAnchor"]
    }, {
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableDynamicColumnsExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-dynamic-columns-example',
      imports: [MatButtonModule, MatTableModule],
      template: "<button matButton=\"elevated\" (click)=\"addColumn()\"> Add column </button>\n<button matButton=\"elevated\" (click)=\"removeColumn()\"> Remove column </button>\n<button matButton=\"elevated\" (click)=\"shuffle()\"> Shuffle </button>\n\n<table mat-table [dataSource]=\"data\" class=\"mat-shadow-2\">\n  @for (column of displayedColumns; track column) {\n    <ng-container [matColumnDef]=\"column\">\n      <th mat-header-cell *matHeaderCellDef> {{column}} </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element[column]}} </td>\n    </ng-container>\n  }\n\n  <tr mat-header-row *matHeaderRowDef=\"columnsToDisplay\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: columnsToDisplay;\"></tr>\n</table>\n",
      styles: ["table {\n  width: 100%;\n}\n\nbutton {\n  margin: 16px 8px;\n}\n"]
    }]
  }]
});

class TableExpandableRowsExample {
  dataSource = ELEMENT_DATA$n;
  columnsToDisplay = ['name', 'weight', 'symbol', 'position'];
  columnsToDisplayWithExpand = [...this.columnsToDisplay, 'expand'];
  expandedElement = null;
  isExpanded(element) {
    return this.expandedElement === element;
  }
  toggle(element) {
    this.expandedElement = this.isExpanded(element) ? null : element;
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableExpandableRowsExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "17.0.0",
    version: "22.4.0-next.1",
    type: TableExpandableRowsExample,
    isStandalone: true,
    selector: "table-expandable-rows-example",
    ngImport: i0,
    template: "<table mat-table\n       [dataSource]=\"dataSource\" multiTemplateDataRows\n       class=\"mat-shadow-2\">\n  @for (column of columnsToDisplay; track column) {\n    <ng-container matColumnDef=\"{{column}}\">\n      <th mat-header-cell *matHeaderCellDef>{{column}}</th>\n      <td mat-cell *matCellDef=\"let element\">{{element[column]}}</td>\n    </ng-container>\n  }\n  <ng-container matColumnDef=\"expand\">\n    <th mat-header-cell *matHeaderCellDef aria-label=\"row actions\">&nbsp;</th>\n    <td mat-cell *matCellDef=\"let element\">\n      <button\n        matIconButton\n        aria-label=\"expand row\"\n        (click)=\"toggle(element); $event.stopPropagation()\"\n        class=\"example-toggle-button\"\n        [class.example-toggle-button-expanded]=\"isExpanded(element)\">\n        <mat-icon>keyboard_arrow_down</mat-icon>\n      </button>\n    </td>\n  </ng-container>\n\n  <!-- Expanded Content Column - The detail row is made up of this one column that spans across all columns -->\n  <ng-container matColumnDef=\"expandedDetail\">\n    <td mat-cell *matCellDef=\"let element\" [attr.colspan]=\"columnsToDisplayWithExpand.length\">\n      <div class=\"example-element-detail-wrapper\"\n        [class.example-element-detail-wrapper-expanded]=\"isExpanded(element)\">\n        <div class=\"example-element-detail\">\n          <div class=\"example-element-diagram\">\n            <div class=\"example-element-position\">{{element.position}}</div>\n            <div class=\"example-element-symbol\">{{element.symbol}}</div>\n            <div class=\"example-element-name\">{{element.name}}</div>\n            <div class=\"example-element-weight\">{{element.weight}}</div>\n          </div>\n          <div class=\"example-element-description\">\n            {{element.description}}\n            <span class=\"example-element-description-attribution\"> -- Wikipedia </span>\n          </div>\n        </div>\n      </div>\n    </td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"columnsToDisplayWithExpand\"></tr>\n  <tr mat-row *matRowDef=\"let element; columns: columnsToDisplayWithExpand;\"\n      class=\"example-element-row\"\n      [class.example-expanded-row]=\"isExpanded(element)\"\n      (click)=\"toggle(element)\">\n  </tr>\n  <tr mat-row *matRowDef=\"let row; columns: ['expandedDetail']\" class=\"example-detail-row\"></tr>\n</table>\n",
    styles: ["table {\n  width: 100%;\n}\n\ntr.example-detail-row {\n  height: 0;\n}\n\ntr.example-element-row {\n  cursor: pointer;\n}\n\ntr.example-element-row:not(.example-expanded-row):hover {\n  background: whitesmoke;\n}\n\ntr.example-element-row:not(.example-expanded-row):active {\n  background: #efefef;\n}\n\n.example-element-row td {\n  border-bottom-width: 0;\n}\n\n.example-element-detail-wrapper {\n  overflow: hidden;\n  display: grid;\n  grid-template-rows: minmax(0, 0fr);\n  grid-template-columns: 100%;\n  transition: grid-template-rows 225ms cubic-bezier(0.4, 0, 0.2, 1);\n}\n\n.example-element-detail-wrapper-expanded {\n  grid-template-rows: minmax(0, 1fr);\n}\n\n.example-element-detail {\n  display: flex;\n  min-height: 0;\n}\n\n.example-element-diagram {\n  min-width: 80px;\n  border: 2px solid black;\n  padding: 8px;\n  font-weight: lighter;\n  margin: 8px 0;\n  height: 104px;\n}\n\n.example-element-symbol {\n  font-weight: bold;\n  font-size: 40px;\n  line-height: normal;\n}\n\n.example-element-description {\n  padding: 16px;\n}\n\n.example-element-description-attribution {\n  opacity: 0.5;\n}\n\n.example-toggle-button {\n  transition: transform 225ms cubic-bezier(0.4, 0, 0.2, 1);\n}\n\n.example-toggle-button-expanded {\n  transform: rotate(180deg);\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }, {
      kind: "ngmodule",
      type: MatButtonModule
    }, {
      kind: "component",
      type: i1$1.MatIconButton,
      selector: "button[mat-icon-button], a[mat-icon-button], button[matIconButton], a[matIconButton]",
      exportAs: ["matButton", "matAnchor"]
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
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableExpandableRowsExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-expandable-rows-example',
      imports: [MatTableModule, MatButtonModule, MatIconModule],
      template: "<table mat-table\n       [dataSource]=\"dataSource\" multiTemplateDataRows\n       class=\"mat-shadow-2\">\n  @for (column of columnsToDisplay; track column) {\n    <ng-container matColumnDef=\"{{column}}\">\n      <th mat-header-cell *matHeaderCellDef>{{column}}</th>\n      <td mat-cell *matCellDef=\"let element\">{{element[column]}}</td>\n    </ng-container>\n  }\n  <ng-container matColumnDef=\"expand\">\n    <th mat-header-cell *matHeaderCellDef aria-label=\"row actions\">&nbsp;</th>\n    <td mat-cell *matCellDef=\"let element\">\n      <button\n        matIconButton\n        aria-label=\"expand row\"\n        (click)=\"toggle(element); $event.stopPropagation()\"\n        class=\"example-toggle-button\"\n        [class.example-toggle-button-expanded]=\"isExpanded(element)\">\n        <mat-icon>keyboard_arrow_down</mat-icon>\n      </button>\n    </td>\n  </ng-container>\n\n  <!-- Expanded Content Column - The detail row is made up of this one column that spans across all columns -->\n  <ng-container matColumnDef=\"expandedDetail\">\n    <td mat-cell *matCellDef=\"let element\" [attr.colspan]=\"columnsToDisplayWithExpand.length\">\n      <div class=\"example-element-detail-wrapper\"\n        [class.example-element-detail-wrapper-expanded]=\"isExpanded(element)\">\n        <div class=\"example-element-detail\">\n          <div class=\"example-element-diagram\">\n            <div class=\"example-element-position\">{{element.position}}</div>\n            <div class=\"example-element-symbol\">{{element.symbol}}</div>\n            <div class=\"example-element-name\">{{element.name}}</div>\n            <div class=\"example-element-weight\">{{element.weight}}</div>\n          </div>\n          <div class=\"example-element-description\">\n            {{element.description}}\n            <span class=\"example-element-description-attribution\"> -- Wikipedia </span>\n          </div>\n        </div>\n      </div>\n    </td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"columnsToDisplayWithExpand\"></tr>\n  <tr mat-row *matRowDef=\"let element; columns: columnsToDisplayWithExpand;\"\n      class=\"example-element-row\"\n      [class.example-expanded-row]=\"isExpanded(element)\"\n      (click)=\"toggle(element)\">\n  </tr>\n  <tr mat-row *matRowDef=\"let row; columns: ['expandedDetail']\" class=\"example-detail-row\"></tr>\n</table>\n",
      styles: ["table {\n  width: 100%;\n}\n\ntr.example-detail-row {\n  height: 0;\n}\n\ntr.example-element-row {\n  cursor: pointer;\n}\n\ntr.example-element-row:not(.example-expanded-row):hover {\n  background: whitesmoke;\n}\n\ntr.example-element-row:not(.example-expanded-row):active {\n  background: #efefef;\n}\n\n.example-element-row td {\n  border-bottom-width: 0;\n}\n\n.example-element-detail-wrapper {\n  overflow: hidden;\n  display: grid;\n  grid-template-rows: minmax(0, 0fr);\n  grid-template-columns: 100%;\n  transition: grid-template-rows 225ms cubic-bezier(0.4, 0, 0.2, 1);\n}\n\n.example-element-detail-wrapper-expanded {\n  grid-template-rows: minmax(0, 1fr);\n}\n\n.example-element-detail {\n  display: flex;\n  min-height: 0;\n}\n\n.example-element-diagram {\n  min-width: 80px;\n  border: 2px solid black;\n  padding: 8px;\n  font-weight: lighter;\n  margin: 8px 0;\n  height: 104px;\n}\n\n.example-element-symbol {\n  font-weight: bold;\n  font-size: 40px;\n  line-height: normal;\n}\n\n.example-element-description {\n  padding: 16px;\n}\n\n.example-element-description-attribution {\n  opacity: 0.5;\n}\n\n.example-toggle-button {\n  transition: transform 225ms cubic-bezier(0.4, 0, 0.2, 1);\n}\n\n.example-toggle-button-expanded {\n  transform: rotate(180deg);\n}\n"]
    }]
  }]
});
const ELEMENT_DATA$n = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H',
  description: `Hydrogen is a chemical element with symbol H and atomic number 1. With a standard
        atomic weight of 1.008, hydrogen is the lightest element on the periodic table.`
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He',
  description: `Helium is a chemical element with symbol He and atomic number 2. It is a
        colorless, odorless, tasteless, non-toxic, inert, monatomic gas, the first in the noble gas
        group in the periodic table. Its boiling point is the lowest among all the elements.`
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li',
  description: `Lithium is a chemical element with symbol Li and atomic number 3. It is a soft,
        silvery-white alkali metal. Under standard conditions, it is the lightest metal and the
        lightest solid element.`
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be',
  description: `Beryllium is a chemical element with symbol Be and atomic number 4. It is a
        relatively rare element in the universe, usually occurring as a product of the spallation of
        larger atomic nuclei that have collided with cosmic rays.`
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B',
  description: `Boron is a chemical element with symbol B and atomic number 5. Produced entirely
        by cosmic ray spallation and supernovae and not by stellar nucleosynthesis, it is a
        low-abundance element in the Solar system and in the Earth's crust.`
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C',
  description: `Carbon is a chemical element with symbol C and atomic number 6. It is nonmetallic
        and tetravalent—making four electrons available to form covalent chemical bonds. It belongs
        to group 14 of the periodic table.`
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N',
  description: `Nitrogen is a chemical element with symbol N and atomic number 7. It was first
        discovered and isolated by Scottish physician Daniel Rutherford in 1772.`
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O',
  description: `Oxygen is a chemical element with symbol O and atomic number 8. It is a member of
         the chalcogen group on the periodic table, a highly reactive nonmetal, and an oxidizing
         agent that readily forms oxides with most elements as well as with other compounds.`
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F',
  description: `Fluorine is a chemical element with symbol F and atomic number 9. It is the
        lightest halogen and exists as a highly toxic pale yellow diatomic gas at standard
        conditions.`
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne',
  description: `Neon is a chemical element with symbol Ne and atomic number 10. It is a noble gas.
        Neon is a colorless, odorless, inert monatomic gas under standard conditions, with about
        two-thirds the density of air.`
}];

const ELEMENT_DATA$m = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H'
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He'
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li'
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be'
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B'
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C'
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N'
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O'
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F'
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne'
}];
class TableFilteringExample {
  displayedColumns = ['position', 'name', 'weight', 'symbol'];
  dataSource = new MatTableDataSource(ELEMENT_DATA$m);
  applyFilter(event) {
    const filterValue = event.target.value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableFilteringExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableFilteringExample,
    isStandalone: true,
    selector: "table-filtering-example",
    ngImport: i0,
    template: "<mat-form-field>\n  <mat-label>Filter</mat-label>\n  <input matInput (keyup)=\"applyFilter($event)\" placeholder=\"Ex. ium\" #input>\n</mat-form-field>\n\n<table mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2\">\n\n  <!-- Position Column -->\n  <ng-container matColumnDef=\"position\">\n    <th mat-header-cell *matHeaderCellDef> No. </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n  </ng-container>\n\n  <!-- Name Column -->\n  <ng-container matColumnDef=\"name\">\n    <th mat-header-cell *matHeaderCellDef> Name </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"weight\">\n    <th mat-header-cell *matHeaderCellDef> Weight </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n  </ng-container>\n\n  <!-- Symbol Column -->\n  <ng-container matColumnDef=\"symbol\">\n    <th mat-header-cell *matHeaderCellDef> Symbol </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n\n  <!-- Row shown when there is no matching data. -->\n  <tr class=\"mat-row\" *matNoDataRow>\n    <td class=\"mat-cell\" colspan=\"4\">No data matching the filter \"{{input.value}}\"</td>\n  </tr>\n</table>\n",
    styles: ["/* Structure */\ntable {\n  width: 100%;\n}\n\n.mat-mdc-form-field {\n  font-size: 14px;\n  width: 100%;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatFormFieldModule
    }, {
      kind: "component",
      type: i1$2.MatFormField,
      selector: "mat-form-field",
      inputs: ["hideRequiredMarker", "color", "floatLabel", "appearance", "subscriptSizing", "hintLabel"],
      exportAs: ["matFormField"]
    }, {
      kind: "directive",
      type: i1$2.MatLabel,
      selector: "mat-label"
    }, {
      kind: "ngmodule",
      type: MatInputModule
    }, {
      kind: "directive",
      type: i2.MatInput,
      selector: "input[matInput], textarea[matInput], select[matNativeControl],      input[matNativeControl], textarea[matNativeControl]",
      inputs: ["disabled", "id", "placeholder", "name", "required", "type", "errorStateMatcher", "aria-describedby", "value", "readonly", "disabledInteractive"],
      exportAs: ["matInput"]
    }, {
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }, {
      kind: "directive",
      type: i1.MatNoDataRow,
      selector: "ng-template[matNoDataRow]"
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableFilteringExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-filtering-example',
      imports: [MatFormFieldModule, MatInputModule, MatTableModule],
      template: "<mat-form-field>\n  <mat-label>Filter</mat-label>\n  <input matInput (keyup)=\"applyFilter($event)\" placeholder=\"Ex. ium\" #input>\n</mat-form-field>\n\n<table mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2\">\n\n  <!-- Position Column -->\n  <ng-container matColumnDef=\"position\">\n    <th mat-header-cell *matHeaderCellDef> No. </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n  </ng-container>\n\n  <!-- Name Column -->\n  <ng-container matColumnDef=\"name\">\n    <th mat-header-cell *matHeaderCellDef> Name </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"weight\">\n    <th mat-header-cell *matHeaderCellDef> Weight </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n  </ng-container>\n\n  <!-- Symbol Column -->\n  <ng-container matColumnDef=\"symbol\">\n    <th mat-header-cell *matHeaderCellDef> Symbol </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n\n  <!-- Row shown when there is no matching data. -->\n  <tr class=\"mat-row\" *matNoDataRow>\n    <td class=\"mat-cell\" colspan=\"4\">No data matching the filter \"{{input.value}}\"</td>\n  </tr>\n</table>\n",
      styles: ["/* Structure */\ntable {\n  width: 100%;\n}\n\n.mat-mdc-form-field {\n  font-size: 14px;\n  width: 100%;\n}\n"]
    }]
  }]
});

class TableFooterRowExample {
  displayedColumns = ['item', 'cost'];
  transactions = [{
    item: 'Beach ball',
    cost: 4
  }, {
    item: 'Towel',
    cost: 5
  }, {
    item: 'Frisbee',
    cost: 2
  }, {
    item: 'Sunscreen',
    cost: 4
  }, {
    item: 'Cooler',
    cost: 25
  }, {
    item: 'Swim suit',
    cost: 15
  }];
  getTotalCost() {
    return this.transactions.map(t => t.cost).reduce((acc, value) => acc + value, 0);
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableFooterRowExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableFooterRowExample,
    isStandalone: true,
    selector: "table-footer-row-example",
    ngImport: i0,
    template: "<table mat-table [dataSource]=\"transactions\" class=\"mat-shadow-2\">\n  <!-- Item Column -->\n  <ng-container matColumnDef=\"item\">\n    <th mat-header-cell *matHeaderCellDef> Item </th>\n    <td mat-cell *matCellDef=\"let transaction\"> {{transaction.item}} </td>\n    <td mat-footer-cell *matFooterCellDef> Total </td>\n  </ng-container>\n\n  <!-- Cost Column -->\n  <ng-container matColumnDef=\"cost\">\n    <th mat-header-cell *matHeaderCellDef> Cost </th>\n    <td mat-cell *matCellDef=\"let transaction\"> {{transaction.cost | currency}} </td>\n    <td mat-footer-cell *matFooterCellDef> {{getTotalCost() | currency}} </td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n  <tr mat-footer-row *matFooterRowDef=\"displayedColumns\"></tr>\n</table>\n",
    styles: ["table {\n  width: 100%;\n}\n\ntr.mat-mdc-footer-row td {\n  font-weight: bold;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatFooterCellDef,
      selector: "[matFooterCellDef]"
    }, {
      kind: "directive",
      type: i1.MatFooterRowDef,
      selector: "[matFooterRowDef]",
      inputs: ["matFooterRowDef", "matFooterRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "directive",
      type: i1.MatFooterCell,
      selector: "mat-footer-cell, td[mat-footer-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }, {
      kind: "component",
      type: i1.MatFooterRow,
      selector: "mat-footer-row, tr[mat-footer-row]",
      exportAs: ["matFooterRow"]
    }, {
      kind: "pipe",
      type: CurrencyPipe,
      name: "currency"
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableFooterRowExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-footer-row-example',
      imports: [MatTableModule, CurrencyPipe],
      template: "<table mat-table [dataSource]=\"transactions\" class=\"mat-shadow-2\">\n  <!-- Item Column -->\n  <ng-container matColumnDef=\"item\">\n    <th mat-header-cell *matHeaderCellDef> Item </th>\n    <td mat-cell *matCellDef=\"let transaction\"> {{transaction.item}} </td>\n    <td mat-footer-cell *matFooterCellDef> Total </td>\n  </ng-container>\n\n  <!-- Cost Column -->\n  <ng-container matColumnDef=\"cost\">\n    <th mat-header-cell *matHeaderCellDef> Cost </th>\n    <td mat-cell *matCellDef=\"let transaction\"> {{transaction.cost | currency}} </td>\n    <td mat-footer-cell *matFooterCellDef> {{getTotalCost() | currency}} </td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n  <tr mat-footer-row *matFooterRowDef=\"displayedColumns\"></tr>\n</table>\n",
      styles: ["table {\n  width: 100%;\n}\n\ntr.mat-mdc-footer-row td {\n  font-weight: bold;\n}\n"]
    }]
  }]
});

class TableHttpExample {
  displayedColumns = ['created', 'state', 'number', 'title'];
  paginator = viewChild.required(MatPaginator, ...(ngDevMode ? [{
    debugName: "paginator"
  }] : []));
  sort = viewChild.required(MatSort, ...(ngDevMode ? [{
    debugName: "sort"
  }] : []));
  sortActive = signal('created', ...(ngDevMode ? [{
    debugName: "sortActive"
  }] : []));
  sortDirection = signal('desc', ...(ngDevMode ? [{
    debugName: "sortDirection"
  }] : []));
  pageIndex = signal(0, ...(ngDevMode ? [{
    debugName: "pageIndex"
  }] : []));
  issueResource = resource({
    ...(ngDevMode ? {
      debugName: "issueResource"
    } : {}),
    params: () => ({
      sort: this.sortActive(),
      order: this.sortDirection(),
      page: this.pageIndex()
    }),
    loader: async ({
      params: {
        sort,
        order,
        page
      },
      abortSignal
    }) => {
      const base = 'https://api.github.com/search/issues';
      const requestUrl = `${base}?q=repo:angular/components&sort=${sort}&order=${order}&page=${page + 1}`;
      const response = await fetch(requestUrl, {
        signal: abortSignal
      });
      if (!response.ok) {
        throw new Error('Rate limit reached');
      }
      return await response.json();
    }
  });
  isLoadingResults = this.issueResource.isLoading;
  isRateLimitReached = computed(() => this.issueResource.error() != null, ...(ngDevMode ? [{
    debugName: "isRateLimitReached"
  }] : []));
  data = computed(() => {
    if (this.isRateLimitReached()) {
      return [];
    }
    return this.issueResource.value()?.items || [];
  }, ...(ngDevMode ? [{
    debugName: "data"
  }] : []));
  resultsLength = computed(() => this.issueResource.value()?.total_count || 0, ...(ngDevMode ? [{
    debugName: "resultsLength"
  }] : []));
  handleSort() {
    this.paginator().pageIndex = 0;
    this.pageIndex.set(0);
    this.sortActive.set(this.sort().active);
    this.sortDirection.set(this.sort().direction);
  }
  handlePage() {
    this.pageIndex.set(this.paginator().pageIndex);
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableHttpExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "17.0.0",
    version: "22.4.0-next.1",
    type: TableHttpExample,
    isStandalone: true,
    selector: "table-http-example",
    viewQueries: [{
      propertyName: "paginator",
      first: true,
      predicate: MatPaginator,
      descendants: true,
      isSignal: true
    }, {
      propertyName: "sort",
      first: true,
      predicate: MatSort,
      descendants: true,
      isSignal: true
    }],
    ngImport: i0,
    template: "<div class=\"example-container mat-shadow-2\">\n  @if (isLoadingResults() || isRateLimitReached()) {\n    <div class=\"example-loading-shade\">\n      @if (isLoadingResults()) {\n        <mat-spinner/>\n      }\n      @if (isRateLimitReached()) {\n        <div class=\"example-rate-limit-reached\">\n          GitHub's API rate limit has been reached. It will be reset in one minute.\n        </div>\n      }\n    </div>\n  }\n\n  <div class=\"example-table-container\">\n    <table\n      mat-table\n      [dataSource]=\"data()\"\n      class=\"example-table\"\n      matSort\n      (matSortChange)=\"handleSort()\"\n      matSortActive=\"created\"\n      matSortDisableClear\n      matSortDirection=\"desc\">\n      <!-- Number Column -->\n      <ng-container matColumnDef=\"number\">\n        <th mat-header-cell *matHeaderCellDef>#</th>\n        <td mat-cell *matCellDef=\"let row\">{{row.number}}</td>\n      </ng-container>\n\n      <!-- Title Column -->\n      <ng-container matColumnDef=\"title\">\n        <th mat-header-cell *matHeaderCellDef>Title</th>\n        <td mat-cell *matCellDef=\"let row\">{{row.title}}</td>\n      </ng-container>\n\n      <!-- State Column -->\n      <ng-container matColumnDef=\"state\">\n        <th mat-header-cell *matHeaderCellDef>State</th>\n        <td mat-cell *matCellDef=\"let row\">{{row.state}}</td>\n      </ng-container>\n\n      <!-- Created Column -->\n      <ng-container matColumnDef=\"created\">\n        <th mat-header-cell *matHeaderCellDef mat-sort-header disableClear>\n          Created\n        </th>\n        <td mat-cell *matCellDef=\"let row\">{{row.created_at | date}}</td>\n      </ng-container>\n\n      <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n      <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n    </table>\n  </div>\n\n  <mat-paginator\n    [length]=\"resultsLength()\"\n    [pageSize]=\"30\"\n    (page)=\"handlePage()\"\n    aria-label=\"Select page of GitHub search results\"></mat-paginator>\n</div>\n",
    styles: ["/* Structure */\n.example-container {\n  position: relative;\n}\n\n.example-table-container {\n  position: relative;\n  height: 400px;\n  overflow: auto;\n}\n\ntable {\n  width: 100%;\n}\n\n.example-loading-shade {\n  position: absolute;\n  top: 0;\n  left: 0;\n  bottom: 56px;\n  right: 0;\n  background: rgba(0, 0, 0, 0.15);\n  z-index: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.example-rate-limit-reached {\n  max-width: 360px;\n  text-align: center;\n}\n\n/* Column Widths */\n.mat-column-number,\n.mat-column-state {\n  width: 64px;\n}\n\n.mat-column-created {\n  width: 124px;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatProgressSpinnerModule
    }, {
      kind: "component",
      type: i1$3.MatProgressSpinner,
      selector: "mat-progress-spinner, mat-spinner",
      inputs: ["color", "mode", "value", "diameter", "strokeWidth"],
      exportAs: ["matProgressSpinner"]
    }, {
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }, {
      kind: "ngmodule",
      type: MatSortModule
    }, {
      kind: "directive",
      type: i1$4.MatSort,
      selector: "[matSort]",
      inputs: ["matSortActive", "matSortStart", "matSortDirection", "matSortDisableClear", "matSortDisabled"],
      outputs: ["matSortChange"],
      exportAs: ["matSort"]
    }, {
      kind: "component",
      type: i1$4.MatSortHeader,
      selector: "[mat-sort-header]",
      inputs: ["mat-sort-header", "arrowPosition", "start", "disabled", "sortActionDescription", "disableClear"],
      exportAs: ["matSortHeader"]
    }, {
      kind: "ngmodule",
      type: MatPaginatorModule
    }, {
      kind: "component",
      type: i1$5.MatPaginator,
      selector: "mat-paginator",
      inputs: ["color", "pageIndex", "length", "pageSize", "pageSizeOptions", "hidePageSize", "showFirstLastButtons", "selectConfig", "disabled"],
      outputs: ["page"],
      exportAs: ["matPaginator"]
    }, {
      kind: "pipe",
      type: DatePipe,
      name: "date"
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableHttpExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-http-example',
      imports: [MatProgressSpinnerModule, MatTableModule, MatSortModule, MatPaginatorModule, DatePipe],
      template: "<div class=\"example-container mat-shadow-2\">\n  @if (isLoadingResults() || isRateLimitReached()) {\n    <div class=\"example-loading-shade\">\n      @if (isLoadingResults()) {\n        <mat-spinner/>\n      }\n      @if (isRateLimitReached()) {\n        <div class=\"example-rate-limit-reached\">\n          GitHub's API rate limit has been reached. It will be reset in one minute.\n        </div>\n      }\n    </div>\n  }\n\n  <div class=\"example-table-container\">\n    <table\n      mat-table\n      [dataSource]=\"data()\"\n      class=\"example-table\"\n      matSort\n      (matSortChange)=\"handleSort()\"\n      matSortActive=\"created\"\n      matSortDisableClear\n      matSortDirection=\"desc\">\n      <!-- Number Column -->\n      <ng-container matColumnDef=\"number\">\n        <th mat-header-cell *matHeaderCellDef>#</th>\n        <td mat-cell *matCellDef=\"let row\">{{row.number}}</td>\n      </ng-container>\n\n      <!-- Title Column -->\n      <ng-container matColumnDef=\"title\">\n        <th mat-header-cell *matHeaderCellDef>Title</th>\n        <td mat-cell *matCellDef=\"let row\">{{row.title}}</td>\n      </ng-container>\n\n      <!-- State Column -->\n      <ng-container matColumnDef=\"state\">\n        <th mat-header-cell *matHeaderCellDef>State</th>\n        <td mat-cell *matCellDef=\"let row\">{{row.state}}</td>\n      </ng-container>\n\n      <!-- Created Column -->\n      <ng-container matColumnDef=\"created\">\n        <th mat-header-cell *matHeaderCellDef mat-sort-header disableClear>\n          Created\n        </th>\n        <td mat-cell *matCellDef=\"let row\">{{row.created_at | date}}</td>\n      </ng-container>\n\n      <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n      <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n    </table>\n  </div>\n\n  <mat-paginator\n    [length]=\"resultsLength()\"\n    [pageSize]=\"30\"\n    (page)=\"handlePage()\"\n    aria-label=\"Select page of GitHub search results\"></mat-paginator>\n</div>\n",
      styles: ["/* Structure */\n.example-container {\n  position: relative;\n}\n\n.example-table-container {\n  position: relative;\n  height: 400px;\n  overflow: auto;\n}\n\ntable {\n  width: 100%;\n}\n\n.example-loading-shade {\n  position: absolute;\n  top: 0;\n  left: 0;\n  bottom: 56px;\n  right: 0;\n  background: rgba(0, 0, 0, 0.15);\n  z-index: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.example-rate-limit-reached {\n  max-width: 360px;\n  text-align: center;\n}\n\n/* Column Widths */\n.mat-column-number,\n.mat-column-state {\n  width: 64px;\n}\n\n.mat-column-created {\n  width: 124px;\n}\n"]
    }]
  }],
  propDecorators: {
    paginator: [{
      type: i0.ViewChild,
      args: [i0.forwardRef(() => MatPaginator), {
        isSignal: true
      }]
    }],
    sort: [{
      type: i0.ViewChild,
      args: [i0.forwardRef(() => MatSort), {
        isSignal: true
      }]
    }]
  }
});

class TableMultipleHeaderFooterExample {
  displayedColumns = ['item', 'cost'];
  transactions = [{
    item: 'Beach ball',
    cost: 4
  }, {
    item: 'Towel',
    cost: 5
  }, {
    item: 'Frisbee',
    cost: 2
  }, {
    item: 'Sunscreen',
    cost: 4
  }, {
    item: 'Cooler',
    cost: 25
  }, {
    item: 'Swim suit',
    cost: 15
  }];
  getTotalCost() {
    return this.transactions.map(t => t.cost).reduce((acc, value) => acc + value, 0);
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableMultipleHeaderFooterExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableMultipleHeaderFooterExample,
    isStandalone: true,
    selector: "table-multiple-header-footer-example",
    ngImport: i0,
    template: "<table mat-table [dataSource]=\"transactions\" class=\"mat-shadow-2\">\n  <!-- Item Column -->\n  <ng-container matColumnDef=\"item\">\n    <th mat-header-cell *matHeaderCellDef> Item </th>\n    <td mat-cell *matCellDef=\"let transaction\"> {{transaction.item}} </td>\n    <td mat-footer-cell *matFooterCellDef> Total </td>\n  </ng-container>\n\n  <!-- Cost Column -->\n  <ng-container matColumnDef=\"cost\">\n    <th mat-header-cell *matHeaderCellDef> Cost </th>\n    <td mat-cell *matCellDef=\"let transaction\"> {{transaction.cost | currency}} </td>\n    <td mat-footer-cell *matFooterCellDef> {{getTotalCost() | currency}} </td>\n  </ng-container>\n\n  <!-- Item Description Column -->\n  <ng-container matColumnDef=\"item-description\">\n    <th mat-header-cell *matHeaderCellDef> Name of the item purchased </th>\n  </ng-container>\n\n  <!-- Cost Description Column -->\n  <ng-container matColumnDef=\"cost-description\">\n    <th mat-header-cell *matHeaderCellDef> Cost of the item in USD </th>\n  </ng-container>\n\n  <!-- Disclaimer column -->\n  <ng-container matColumnDef=\"disclaimer\">\n    <td mat-footer-cell *matFooterCellDef colspan=\"2\">\n      Please note that the cost of items displayed are completely and totally made up.\n    </td>\n  </ng-container>\n\n  <!-- The table will render two header rows, one data row per data object, and two footer rows. -->\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"\n      class=\"example-first-header-row\">\n  </tr>\n  <tr mat-header-row *matHeaderRowDef=\"['item-description', 'cost-description']\"\n      class=\"example-second-header-row\">\n  </tr>\n\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n\n  <tr mat-footer-row *matFooterRowDef=\"displayedColumns\" class=\"example-first-footer-row\"></tr>\n  <tr mat-footer-row *matFooterRowDef=\"['disclaimer']\" class=\"example-second-footer-row\"></tr>\n</table>\n",
    styles: ["table {\n  width: 100%;\n}\n\n.example-first-header-row th {\n  border-bottom: none;\n}\n\n.example-second-header-row {\n  font-style: italic;\n}\n\n.example-first-footer-row {\n  font-weight: bold;\n}\n\n.example-second-footer-row td {\n  font-style: italic;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatFooterCellDef,
      selector: "[matFooterCellDef]"
    }, {
      kind: "directive",
      type: i1.MatFooterRowDef,
      selector: "[matFooterRowDef]",
      inputs: ["matFooterRowDef", "matFooterRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "directive",
      type: i1.MatFooterCell,
      selector: "mat-footer-cell, td[mat-footer-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }, {
      kind: "component",
      type: i1.MatFooterRow,
      selector: "mat-footer-row, tr[mat-footer-row]",
      exportAs: ["matFooterRow"]
    }, {
      kind: "pipe",
      type: CurrencyPipe,
      name: "currency"
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableMultipleHeaderFooterExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-multiple-header-footer-example',
      imports: [MatTableModule, CurrencyPipe],
      template: "<table mat-table [dataSource]=\"transactions\" class=\"mat-shadow-2\">\n  <!-- Item Column -->\n  <ng-container matColumnDef=\"item\">\n    <th mat-header-cell *matHeaderCellDef> Item </th>\n    <td mat-cell *matCellDef=\"let transaction\"> {{transaction.item}} </td>\n    <td mat-footer-cell *matFooterCellDef> Total </td>\n  </ng-container>\n\n  <!-- Cost Column -->\n  <ng-container matColumnDef=\"cost\">\n    <th mat-header-cell *matHeaderCellDef> Cost </th>\n    <td mat-cell *matCellDef=\"let transaction\"> {{transaction.cost | currency}} </td>\n    <td mat-footer-cell *matFooterCellDef> {{getTotalCost() | currency}} </td>\n  </ng-container>\n\n  <!-- Item Description Column -->\n  <ng-container matColumnDef=\"item-description\">\n    <th mat-header-cell *matHeaderCellDef> Name of the item purchased </th>\n  </ng-container>\n\n  <!-- Cost Description Column -->\n  <ng-container matColumnDef=\"cost-description\">\n    <th mat-header-cell *matHeaderCellDef> Cost of the item in USD </th>\n  </ng-container>\n\n  <!-- Disclaimer column -->\n  <ng-container matColumnDef=\"disclaimer\">\n    <td mat-footer-cell *matFooterCellDef colspan=\"2\">\n      Please note that the cost of items displayed are completely and totally made up.\n    </td>\n  </ng-container>\n\n  <!-- The table will render two header rows, one data row per data object, and two footer rows. -->\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"\n      class=\"example-first-header-row\">\n  </tr>\n  <tr mat-header-row *matHeaderRowDef=\"['item-description', 'cost-description']\"\n      class=\"example-second-header-row\">\n  </tr>\n\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n\n  <tr mat-footer-row *matFooterRowDef=\"displayedColumns\" class=\"example-first-footer-row\"></tr>\n  <tr mat-footer-row *matFooterRowDef=\"['disclaimer']\" class=\"example-second-footer-row\"></tr>\n</table>\n",
      styles: ["table {\n  width: 100%;\n}\n\n.example-first-header-row th {\n  border-bottom: none;\n}\n\n.example-second-header-row {\n  font-style: italic;\n}\n\n.example-first-footer-row {\n  font-weight: bold;\n}\n\n.example-second-footer-row td {\n  font-style: italic;\n}\n"]
    }]
  }]
});

class TableMultipleRowTemplateExample {
  displayedColumns = ['position', 'name', 'weight', 'symbol'];
  dataSource = new MatTableDataSource(ELEMENT_DATA$l);
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableMultipleRowTemplateExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableMultipleRowTemplateExample,
    isStandalone: true,
    selector: "table-multiple-row-template-example",
    ngImport: i0,
    template: "<div class=\"mat-shadow-2\">\n  <table mat-table [dataSource]=\"dataSource\" multiTemplateDataRows>\n    <!-- Position Column -->\n    <ng-container matColumnDef=\"position\">\n      <th mat-header-cell *matHeaderCellDef>No.</th>\n      <td mat-cell *matCellDef=\"let element\">{{element.position}}</td>\n    </ng-container>\n\n    <!-- Name Column -->\n    <ng-container matColumnDef=\"name\">\n      <th mat-header-cell *matHeaderCellDef>Name</th>\n      <td mat-cell *matCellDef=\"let element\">{{element.name}}</td>\n    </ng-container>\n\n    <!-- Weight Column -->\n    <ng-container matColumnDef=\"weight\">\n      <th mat-header-cell *matHeaderCellDef>Weight</th>\n      <td mat-cell *matCellDef=\"let element\">{{element.weight}}</td>\n    </ng-container>\n\n    <!-- Symbol Column -->\n    <ng-container matColumnDef=\"symbol\">\n      <th mat-header-cell *matHeaderCellDef>Symbol</th>\n      <td mat-cell *matCellDef=\"let element\">{{element.symbol}}</td>\n    </ng-container>\n\n    <!-- Secondary Column -->\n    <ng-container matColumnDef=\"secondary\">\n      <td mat-cell [attr.colspan]=\"displayedColumns.length\" *matCellDef=\"let element\">\n        Secondary row for the element {{element.name}}\n      </td>\n    </ng-container>\n\n    <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n    <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n    <tr mat-row *matRowDef=\"let row; columns: ['secondary'];\"></tr>\n  </table>\n</div>\n",
    styles: ["table {\n  width: 100%;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableMultipleRowTemplateExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-multiple-row-template-example',
      imports: [MatTableModule],
      template: "<div class=\"mat-shadow-2\">\n  <table mat-table [dataSource]=\"dataSource\" multiTemplateDataRows>\n    <!-- Position Column -->\n    <ng-container matColumnDef=\"position\">\n      <th mat-header-cell *matHeaderCellDef>No.</th>\n      <td mat-cell *matCellDef=\"let element\">{{element.position}}</td>\n    </ng-container>\n\n    <!-- Name Column -->\n    <ng-container matColumnDef=\"name\">\n      <th mat-header-cell *matHeaderCellDef>Name</th>\n      <td mat-cell *matCellDef=\"let element\">{{element.name}}</td>\n    </ng-container>\n\n    <!-- Weight Column -->\n    <ng-container matColumnDef=\"weight\">\n      <th mat-header-cell *matHeaderCellDef>Weight</th>\n      <td mat-cell *matCellDef=\"let element\">{{element.weight}}</td>\n    </ng-container>\n\n    <!-- Symbol Column -->\n    <ng-container matColumnDef=\"symbol\">\n      <th mat-header-cell *matHeaderCellDef>Symbol</th>\n      <td mat-cell *matCellDef=\"let element\">{{element.symbol}}</td>\n    </ng-container>\n\n    <!-- Secondary Column -->\n    <ng-container matColumnDef=\"secondary\">\n      <td mat-cell [attr.colspan]=\"displayedColumns.length\" *matCellDef=\"let element\">\n        Secondary row for the element {{element.name}}\n      </td>\n    </ng-container>\n\n    <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n    <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n    <tr mat-row *matRowDef=\"let row; columns: ['secondary'];\"></tr>\n  </table>\n</div>\n",
      styles: ["table {\n  width: 100%;\n}\n"]
    }]
  }]
});
const ELEMENT_DATA$l = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H'
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He'
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li'
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be'
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B'
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C'
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N'
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O'
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F'
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne'
}, {
  position: 11,
  name: 'Sodium',
  weight: 22.9897,
  symbol: 'Na'
}, {
  position: 12,
  name: 'Magnesium',
  weight: 24.305,
  symbol: 'Mg'
}, {
  position: 13,
  name: 'Aluminum',
  weight: 26.9815,
  symbol: 'Al'
}, {
  position: 14,
  name: 'Silicon',
  weight: 28.0855,
  symbol: 'Si'
}, {
  position: 15,
  name: 'Phosphorus',
  weight: 30.9738,
  symbol: 'P'
}, {
  position: 16,
  name: 'Sulfur',
  weight: 32.065,
  symbol: 'S'
}, {
  position: 17,
  name: 'Chlorine',
  weight: 35.453,
  symbol: 'Cl'
}, {
  position: 18,
  name: 'Argon',
  weight: 39.948,
  symbol: 'Ar'
}, {
  position: 19,
  name: 'Potassium',
  weight: 39.0983,
  symbol: 'K'
}, {
  position: 20,
  name: 'Calcium',
  weight: 40.078,
  symbol: 'Ca'
}];

const FRUITS = ['blueberry', 'lychee', 'kiwi', 'mango', 'peach', 'lime', 'pomegranate', 'pineapple'];
const NAMES = ['Maia', 'Asher', 'Olivia', 'Atticus', 'Amelia', 'Jack', 'Charlotte', 'Theodore', 'Isla', 'Oliver', 'Isabella', 'Jasper', 'Cora', 'Levi', 'Violet', 'Arthur', 'Mia', 'Thomas', 'Elizabeth'];
class TableOverviewExample {
  displayedColumns = ['id', 'name', 'progress', 'fruit'];
  dataSource;
  paginator;
  sort;
  constructor() {
    const users = Array.from({
      length: 100
    }, (_, k) => createNewUser(k + 1));
    this.dataSource = new MatTableDataSource(users);
  }
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
  applyFilter(event) {
    const filterValue = event.target.value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableOverviewExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableOverviewExample,
    isStandalone: true,
    selector: "table-overview-example",
    viewQueries: [{
      propertyName: "paginator",
      first: true,
      predicate: MatPaginator,
      descendants: true
    }, {
      propertyName: "sort",
      first: true,
      predicate: MatSort,
      descendants: true
    }],
    ngImport: i0,
    template: "<mat-form-field>\n  <mat-label>Filter</mat-label>\n  <input matInput (keyup)=\"applyFilter($event)\" placeholder=\"Ex. Mia\" #input>\n</mat-form-field>\n\n<div class=\"mat-shadow-2\">\n  <table mat-table [dataSource]=\"dataSource\" matSort>\n\n    <!-- ID Column -->\n    <ng-container matColumnDef=\"id\">\n      <th mat-header-cell *matHeaderCellDef mat-sort-header> ID </th>\n      <td mat-cell *matCellDef=\"let row\"> {{row.id}} </td>\n    </ng-container>\n\n    <!-- Progress Column -->\n    <ng-container matColumnDef=\"progress\">\n      <th mat-header-cell *matHeaderCellDef mat-sort-header> Progress </th>\n      <td mat-cell *matCellDef=\"let row\"> {{row.progress}}% </td>\n    </ng-container>\n\n    <!-- Name Column -->\n    <ng-container matColumnDef=\"name\">\n      <th mat-header-cell *matHeaderCellDef mat-sort-header> Name </th>\n      <td mat-cell *matCellDef=\"let row\"> {{row.name}} </td>\n    </ng-container>\n\n    <!-- Fruit Column -->\n    <ng-container matColumnDef=\"fruit\">\n      <th mat-header-cell *matHeaderCellDef mat-sort-header> Fruit </th>\n      <td mat-cell *matCellDef=\"let row\"> {{row.fruit}} </td>\n    </ng-container>\n\n    <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n    <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n\n    <!-- Row shown when there is no matching data. -->\n    <tr class=\"mat-row\" *matNoDataRow>\n      <td class=\"mat-cell\" colspan=\"4\">No data matching the filter \"{{input.value}}\"</td>\n    </tr>\n  </table>\n\n  <mat-paginator [pageSizeOptions]=\"[5, 10, 25, 100]\" aria-label=\"Select page of users\"></mat-paginator>\n</div>\n\n",
    styles: ["table {\n  width: 100%;\n}\n\n.mat-mdc-form-field {\n  font-size: 14px;\n  width: 100%;\n}\n\ntd, th {\n  width: 25%;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatFormFieldModule
    }, {
      kind: "component",
      type: i1$2.MatFormField,
      selector: "mat-form-field",
      inputs: ["hideRequiredMarker", "color", "floatLabel", "appearance", "subscriptSizing", "hintLabel"],
      exportAs: ["matFormField"]
    }, {
      kind: "directive",
      type: i1$2.MatLabel,
      selector: "mat-label"
    }, {
      kind: "ngmodule",
      type: MatInputModule
    }, {
      kind: "directive",
      type: i2.MatInput,
      selector: "input[matInput], textarea[matInput], select[matNativeControl],      input[matNativeControl], textarea[matNativeControl]",
      inputs: ["disabled", "id", "placeholder", "name", "required", "type", "errorStateMatcher", "aria-describedby", "value", "readonly", "disabledInteractive"],
      exportAs: ["matInput"]
    }, {
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }, {
      kind: "directive",
      type: i1.MatNoDataRow,
      selector: "ng-template[matNoDataRow]"
    }, {
      kind: "ngmodule",
      type: MatSortModule
    }, {
      kind: "directive",
      type: i1$4.MatSort,
      selector: "[matSort]",
      inputs: ["matSortActive", "matSortStart", "matSortDirection", "matSortDisableClear", "matSortDisabled"],
      outputs: ["matSortChange"],
      exportAs: ["matSort"]
    }, {
      kind: "component",
      type: i1$4.MatSortHeader,
      selector: "[mat-sort-header]",
      inputs: ["mat-sort-header", "arrowPosition", "start", "disabled", "sortActionDescription", "disableClear"],
      exportAs: ["matSortHeader"]
    }, {
      kind: "ngmodule",
      type: MatPaginatorModule
    }, {
      kind: "component",
      type: i1$5.MatPaginator,
      selector: "mat-paginator",
      inputs: ["color", "pageIndex", "length", "pageSize", "pageSizeOptions", "hidePageSize", "showFirstLastButtons", "selectConfig", "disabled"],
      outputs: ["page"],
      exportAs: ["matPaginator"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableOverviewExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-overview-example',
      imports: [MatFormFieldModule, MatInputModule, MatTableModule, MatSortModule, MatPaginatorModule],
      template: "<mat-form-field>\n  <mat-label>Filter</mat-label>\n  <input matInput (keyup)=\"applyFilter($event)\" placeholder=\"Ex. Mia\" #input>\n</mat-form-field>\n\n<div class=\"mat-shadow-2\">\n  <table mat-table [dataSource]=\"dataSource\" matSort>\n\n    <!-- ID Column -->\n    <ng-container matColumnDef=\"id\">\n      <th mat-header-cell *matHeaderCellDef mat-sort-header> ID </th>\n      <td mat-cell *matCellDef=\"let row\"> {{row.id}} </td>\n    </ng-container>\n\n    <!-- Progress Column -->\n    <ng-container matColumnDef=\"progress\">\n      <th mat-header-cell *matHeaderCellDef mat-sort-header> Progress </th>\n      <td mat-cell *matCellDef=\"let row\"> {{row.progress}}% </td>\n    </ng-container>\n\n    <!-- Name Column -->\n    <ng-container matColumnDef=\"name\">\n      <th mat-header-cell *matHeaderCellDef mat-sort-header> Name </th>\n      <td mat-cell *matCellDef=\"let row\"> {{row.name}} </td>\n    </ng-container>\n\n    <!-- Fruit Column -->\n    <ng-container matColumnDef=\"fruit\">\n      <th mat-header-cell *matHeaderCellDef mat-sort-header> Fruit </th>\n      <td mat-cell *matCellDef=\"let row\"> {{row.fruit}} </td>\n    </ng-container>\n\n    <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n    <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n\n    <!-- Row shown when there is no matching data. -->\n    <tr class=\"mat-row\" *matNoDataRow>\n      <td class=\"mat-cell\" colspan=\"4\">No data matching the filter \"{{input.value}}\"</td>\n    </tr>\n  </table>\n\n  <mat-paginator [pageSizeOptions]=\"[5, 10, 25, 100]\" aria-label=\"Select page of users\"></mat-paginator>\n</div>\n\n",
      styles: ["table {\n  width: 100%;\n}\n\n.mat-mdc-form-field {\n  font-size: 14px;\n  width: 100%;\n}\n\ntd, th {\n  width: 25%;\n}\n"]
    }]
  }],
  ctorParameters: () => [],
  propDecorators: {
    paginator: [{
      type: ViewChild,
      args: [MatPaginator]
    }],
    sort: [{
      type: ViewChild,
      args: [MatSort]
    }]
  }
});
function createNewUser(id) {
  const name = NAMES[Math.round(Math.random() * (NAMES.length - 1))] + ' ' + NAMES[Math.round(Math.random() * (NAMES.length - 1))].charAt(0) + '.';
  return {
    id: id.toString(),
    name: name,
    progress: Math.round(Math.random() * 100).toString(),
    fruit: FRUITS[Math.round(Math.random() * (FRUITS.length - 1))]
  };
}

class TablePaginationExample {
  displayedColumns = ['position', 'name', 'weight', 'symbol'];
  dataSource = new MatTableDataSource(ELEMENT_DATA$k);
  paginator;
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TablePaginationExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TablePaginationExample,
    isStandalone: true,
    selector: "table-pagination-example",
    viewQueries: [{
      propertyName: "paginator",
      first: true,
      predicate: MatPaginator,
      descendants: true
    }],
    ngImport: i0,
    template: "<div class=\"mat-shadow-2\">\n  <table mat-table [dataSource]=\"dataSource\">\n\n    <!-- Position Column -->\n    <ng-container matColumnDef=\"position\">\n      <th mat-header-cell *matHeaderCellDef> No. </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n    </ng-container>\n\n    <!-- Name Column -->\n    <ng-container matColumnDef=\"name\">\n      <th mat-header-cell *matHeaderCellDef> Name </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n    </ng-container>\n\n    <!-- Weight Column -->\n    <ng-container matColumnDef=\"weight\">\n      <th mat-header-cell *matHeaderCellDef> Weight </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n    </ng-container>\n\n    <!-- Symbol Column -->\n    <ng-container matColumnDef=\"symbol\">\n      <th mat-header-cell *matHeaderCellDef> Symbol </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n    </ng-container>\n\n    <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n    <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n  </table>\n\n  <mat-paginator [pageSizeOptions]=\"[5, 10, 20]\"\n                 showFirstLastButtons\n                 aria-label=\"Select page of periodic elements\">\n  </mat-paginator>\n</div>\n",
    styles: ["table {\n  width: 100%;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }, {
      kind: "ngmodule",
      type: MatPaginatorModule
    }, {
      kind: "component",
      type: i1$5.MatPaginator,
      selector: "mat-paginator",
      inputs: ["color", "pageIndex", "length", "pageSize", "pageSizeOptions", "hidePageSize", "showFirstLastButtons", "selectConfig", "disabled"],
      outputs: ["page"],
      exportAs: ["matPaginator"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TablePaginationExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-pagination-example',
      imports: [MatTableModule, MatPaginatorModule],
      template: "<div class=\"mat-shadow-2\">\n  <table mat-table [dataSource]=\"dataSource\">\n\n    <!-- Position Column -->\n    <ng-container matColumnDef=\"position\">\n      <th mat-header-cell *matHeaderCellDef> No. </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n    </ng-container>\n\n    <!-- Name Column -->\n    <ng-container matColumnDef=\"name\">\n      <th mat-header-cell *matHeaderCellDef> Name </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n    </ng-container>\n\n    <!-- Weight Column -->\n    <ng-container matColumnDef=\"weight\">\n      <th mat-header-cell *matHeaderCellDef> Weight </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n    </ng-container>\n\n    <!-- Symbol Column -->\n    <ng-container matColumnDef=\"symbol\">\n      <th mat-header-cell *matHeaderCellDef> Symbol </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n    </ng-container>\n\n    <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n    <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n  </table>\n\n  <mat-paginator [pageSizeOptions]=\"[5, 10, 20]\"\n                 showFirstLastButtons\n                 aria-label=\"Select page of periodic elements\">\n  </mat-paginator>\n</div>\n",
      styles: ["table {\n  width: 100%;\n}\n"]
    }]
  }],
  propDecorators: {
    paginator: [{
      type: ViewChild,
      args: [MatPaginator]
    }]
  }
});
const ELEMENT_DATA$k = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H'
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He'
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li'
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be'
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B'
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C'
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N'
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O'
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F'
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne'
}, {
  position: 11,
  name: 'Sodium',
  weight: 22.9897,
  symbol: 'Na'
}, {
  position: 12,
  name: 'Magnesium',
  weight: 24.305,
  symbol: 'Mg'
}, {
  position: 13,
  name: 'Aluminum',
  weight: 26.9815,
  symbol: 'Al'
}, {
  position: 14,
  name: 'Silicon',
  weight: 28.0855,
  symbol: 'Si'
}, {
  position: 15,
  name: 'Phosphorus',
  weight: 30.9738,
  symbol: 'P'
}, {
  position: 16,
  name: 'Sulfur',
  weight: 32.065,
  symbol: 'S'
}, {
  position: 17,
  name: 'Chlorine',
  weight: 35.453,
  symbol: 'Cl'
}, {
  position: 18,
  name: 'Argon',
  weight: 39.948,
  symbol: 'Ar'
}, {
  position: 19,
  name: 'Potassium',
  weight: 39.0983,
  symbol: 'K'
}, {
  position: 20,
  name: 'Calcium',
  weight: 40.078,
  symbol: 'Ca'
}];

class TableRowContextExample {
  displayedColumns = ['$implicit', 'index', 'count', 'first', 'last', 'even', 'odd'];
  data = ['one', 'two', 'three', 'four', 'five'];
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableRowContextExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableRowContextExample,
    isStandalone: true,
    selector: "table-row-context-example",
    ngImport: i0,
    template: "<table mat-table [dataSource]=\"data\" class=\"mat-shadow-2\">\n  <!-- Implicit Column -->\n  <ng-container matColumnDef=\"$implicit\">\n    <th mat-header-cell *matHeaderCellDef> $implicit </th>\n    <td mat-cell *matCellDef=\"let data\"> {{data}} </td>\n  </ng-container>\n\n  <!-- Index Column -->\n  <ng-container matColumnDef=\"index\">\n    <th mat-header-cell *matHeaderCellDef> index </th>\n    <td mat-cell *matCellDef=\"let index = index\"> {{index}} </td>\n  </ng-container>\n\n  <!-- Count Column -->\n  <ng-container matColumnDef=\"count\">\n    <th mat-header-cell *matHeaderCellDef> count </th>\n    <td mat-cell *matCellDef=\"let count = count\"> {{count}} </td>\n  </ng-container>\n\n  <!-- First Column -->\n  <ng-container matColumnDef=\"first\">\n    <th mat-header-cell *matHeaderCellDef> first </th>\n    <td mat-cell *matCellDef=\"let first = first\"> {{first}} </td>\n  </ng-container>\n\n  <!-- Last Column -->\n  <ng-container matColumnDef=\"last\">\n    <th mat-header-cell *matHeaderCellDef> last </th>\n    <td mat-cell *matCellDef=\"let last = last\"> {{last}} </td>\n  </ng-container>\n\n  <!-- Even Column -->\n  <ng-container matColumnDef=\"even\">\n    <th mat-header-cell *matHeaderCellDef> even </th>\n    <td mat-cell *matCellDef=\"let even = even\"> {{even}} </td>\n  </ng-container>\n\n  <!-- Odd Column -->\n  <ng-container matColumnDef=\"odd\">\n    <th mat-header-cell *matHeaderCellDef> odd </th>\n    <td mat-cell *matCellDef=\"let odd = odd\"> {{odd}} </td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n</table>\n",
    styles: ["table {\n  width: 100%;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableRowContextExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-row-context-example',
      imports: [MatTableModule],
      template: "<table mat-table [dataSource]=\"data\" class=\"mat-shadow-2\">\n  <!-- Implicit Column -->\n  <ng-container matColumnDef=\"$implicit\">\n    <th mat-header-cell *matHeaderCellDef> $implicit </th>\n    <td mat-cell *matCellDef=\"let data\"> {{data}} </td>\n  </ng-container>\n\n  <!-- Index Column -->\n  <ng-container matColumnDef=\"index\">\n    <th mat-header-cell *matHeaderCellDef> index </th>\n    <td mat-cell *matCellDef=\"let index = index\"> {{index}} </td>\n  </ng-container>\n\n  <!-- Count Column -->\n  <ng-container matColumnDef=\"count\">\n    <th mat-header-cell *matHeaderCellDef> count </th>\n    <td mat-cell *matCellDef=\"let count = count\"> {{count}} </td>\n  </ng-container>\n\n  <!-- First Column -->\n  <ng-container matColumnDef=\"first\">\n    <th mat-header-cell *matHeaderCellDef> first </th>\n    <td mat-cell *matCellDef=\"let first = first\"> {{first}} </td>\n  </ng-container>\n\n  <!-- Last Column -->\n  <ng-container matColumnDef=\"last\">\n    <th mat-header-cell *matHeaderCellDef> last </th>\n    <td mat-cell *matCellDef=\"let last = last\"> {{last}} </td>\n  </ng-container>\n\n  <!-- Even Column -->\n  <ng-container matColumnDef=\"even\">\n    <th mat-header-cell *matHeaderCellDef> even </th>\n    <td mat-cell *matCellDef=\"let even = even\"> {{even}} </td>\n  </ng-container>\n\n  <!-- Odd Column -->\n  <ng-container matColumnDef=\"odd\">\n    <th mat-header-cell *matHeaderCellDef> odd </th>\n    <td mat-cell *matCellDef=\"let odd = odd\"> {{odd}} </td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n</table>\n",
      styles: ["table {\n  width: 100%;\n}\n"]
    }]
  }]
});

const ELEMENT_DATA$j = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H'
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He'
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li'
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be'
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B'
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C'
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N'
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O'
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F'
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne'
}];
class TableSelectionExample {
  displayedColumns = ['select', 'position', 'name', 'weight', 'symbol'];
  dataSource = new MatTableDataSource(ELEMENT_DATA$j);
  selection = new SelectionModel(true, []);
  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }
  toggleAllRows() {
    if (this.isAllSelected()) {
      this.selection.clear();
      return;
    }
    this.selection.select(...this.dataSource.data);
  }
  checkboxLabel(row) {
    if (!row) {
      return `${this.isAllSelected() ? 'deselect' : 'select'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.position + 1}`;
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableSelectionExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableSelectionExample,
    isStandalone: true,
    selector: "table-selection-example",
    ngImport: i0,
    template: "<table mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2\">\n\n  <!-- Checkbox Column -->\n  <ng-container matColumnDef=\"select\">\n    <th mat-header-cell *matHeaderCellDef>\n      <mat-checkbox (change)=\"$event ? toggleAllRows() : null\"\n                    [checked]=\"selection.hasValue() && isAllSelected()\"\n                    [indeterminate]=\"selection.hasValue() && !isAllSelected()\"\n                    [aria-label]=\"checkboxLabel()\">\n      </mat-checkbox>\n    </th>\n    <td mat-cell *matCellDef=\"let row\">\n      <mat-checkbox (click)=\"$event.stopPropagation()\"\n                    (change)=\"$event ? selection.toggle(row) : null\"\n                    [checked]=\"selection.isSelected(row)\"\n                    [aria-label]=\"checkboxLabel(row)\">\n      </mat-checkbox>\n    </td>\n  </ng-container>\n\n  <!-- Position Column -->\n  <ng-container matColumnDef=\"position\">\n    <th mat-header-cell *matHeaderCellDef> No. </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n  </ng-container>\n\n  <!-- Name Column -->\n  <ng-container matColumnDef=\"name\">\n    <th mat-header-cell *matHeaderCellDef> Name </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"weight\">\n    <th mat-header-cell *matHeaderCellDef> Weight </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n  </ng-container>\n\n  <!-- Symbol Column -->\n  <ng-container matColumnDef=\"symbol\">\n    <th mat-header-cell *matHeaderCellDef> Symbol </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"\n      (click)=\"selection.toggle(row)\">\n  </tr>\n</table>\n",
    styles: ["table {\n  width: 100%;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }, {
      kind: "ngmodule",
      type: MatCheckboxModule
    }, {
      kind: "component",
      type: i2$1.MatCheckbox,
      selector: "mat-checkbox",
      inputs: ["aria-label", "aria-labelledby", "aria-describedby", "aria-expanded", "aria-controls", "aria-owns", "id", "required", "labelPosition", "name", "value", "disableRipple", "tabIndex", "color", "disabledInteractive", "checked", "disabled", "indeterminate"],
      outputs: ["change", "indeterminateChange"],
      exportAs: ["matCheckbox"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableSelectionExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-selection-example',
      imports: [MatTableModule, MatCheckboxModule],
      template: "<table mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2\">\n\n  <!-- Checkbox Column -->\n  <ng-container matColumnDef=\"select\">\n    <th mat-header-cell *matHeaderCellDef>\n      <mat-checkbox (change)=\"$event ? toggleAllRows() : null\"\n                    [checked]=\"selection.hasValue() && isAllSelected()\"\n                    [indeterminate]=\"selection.hasValue() && !isAllSelected()\"\n                    [aria-label]=\"checkboxLabel()\">\n      </mat-checkbox>\n    </th>\n    <td mat-cell *matCellDef=\"let row\">\n      <mat-checkbox (click)=\"$event.stopPropagation()\"\n                    (change)=\"$event ? selection.toggle(row) : null\"\n                    [checked]=\"selection.isSelected(row)\"\n                    [aria-label]=\"checkboxLabel(row)\">\n      </mat-checkbox>\n    </td>\n  </ng-container>\n\n  <!-- Position Column -->\n  <ng-container matColumnDef=\"position\">\n    <th mat-header-cell *matHeaderCellDef> No. </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n  </ng-container>\n\n  <!-- Name Column -->\n  <ng-container matColumnDef=\"name\">\n    <th mat-header-cell *matHeaderCellDef> Name </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"weight\">\n    <th mat-header-cell *matHeaderCellDef> Weight </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n  </ng-container>\n\n  <!-- Symbol Column -->\n  <ng-container matColumnDef=\"symbol\">\n    <th mat-header-cell *matHeaderCellDef> Symbol </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"\n      (click)=\"selection.toggle(row)\">\n  </tr>\n</table>\n",
      styles: ["table {\n  width: 100%;\n}\n"]
    }]
  }]
});

const ELEMENT_DATA$i = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H'
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He'
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li'
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be'
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B'
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C'
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N'
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O'
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F'
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne'
}];
class TableSortingExample {
  _liveAnnouncer = inject(LiveAnnouncer);
  displayedColumns = ['position', 'name', 'weight', 'symbol'];
  dataSource = new MatTableDataSource(ELEMENT_DATA$i);
  sort;
  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
  }
  announceSortChange(sortState) {
    if (sortState.direction) {
      this._liveAnnouncer.announce(`Sorted ${sortState.direction}ending`);
    } else {
      this._liveAnnouncer.announce('Sorting cleared');
    }
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableSortingExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableSortingExample,
    isStandalone: true,
    selector: "table-sorting-example",
    viewQueries: [{
      propertyName: "sort",
      first: true,
      predicate: MatSort,
      descendants: true
    }],
    ngImport: i0,
    template: "<table mat-table [dataSource]=\"dataSource\" matSort (matSortChange)=\"announceSortChange($event)\"\n       class=\"mat-shadow-2\">\n\n  <!-- Position Column -->\n  <ng-container matColumnDef=\"position\">\n    <th mat-header-cell *matHeaderCellDef mat-sort-header sortActionDescription=\"Sort by number\">\n      No.\n    </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n  </ng-container>\n\n  <!-- Name Column -->\n  <ng-container matColumnDef=\"name\">\n    <th mat-header-cell *matHeaderCellDef mat-sort-header sortActionDescription=\"Sort by name\">\n      Name\n    </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"weight\">\n    <th mat-header-cell *matHeaderCellDef mat-sort-header sortActionDescription=\"Sort by weight\">\n      Weight\n    </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n  </ng-container>\n\n  <!-- Symbol Column -->\n  <ng-container matColumnDef=\"symbol\">\n    <th mat-header-cell *matHeaderCellDef mat-sort-header sortActionDescription=\"Sort by symbol\">\n      Symbol\n    </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n</table>\n",
    styles: ["table {\n  width: 100%;\n}\n\nth.mat-sort-header-sorted {\n  color: black;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }, {
      kind: "ngmodule",
      type: MatSortModule
    }, {
      kind: "directive",
      type: i1$4.MatSort,
      selector: "[matSort]",
      inputs: ["matSortActive", "matSortStart", "matSortDirection", "matSortDisableClear", "matSortDisabled"],
      outputs: ["matSortChange"],
      exportAs: ["matSort"]
    }, {
      kind: "component",
      type: i1$4.MatSortHeader,
      selector: "[mat-sort-header]",
      inputs: ["mat-sort-header", "arrowPosition", "start", "disabled", "sortActionDescription", "disableClear"],
      exportAs: ["matSortHeader"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableSortingExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-sorting-example',
      imports: [MatTableModule, MatSortModule],
      template: "<table mat-table [dataSource]=\"dataSource\" matSort (matSortChange)=\"announceSortChange($event)\"\n       class=\"mat-shadow-2\">\n\n  <!-- Position Column -->\n  <ng-container matColumnDef=\"position\">\n    <th mat-header-cell *matHeaderCellDef mat-sort-header sortActionDescription=\"Sort by number\">\n      No.\n    </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n  </ng-container>\n\n  <!-- Name Column -->\n  <ng-container matColumnDef=\"name\">\n    <th mat-header-cell *matHeaderCellDef mat-sort-header sortActionDescription=\"Sort by name\">\n      Name\n    </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"weight\">\n    <th mat-header-cell *matHeaderCellDef mat-sort-header sortActionDescription=\"Sort by weight\">\n      Weight\n    </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n  </ng-container>\n\n  <!-- Symbol Column -->\n  <ng-container matColumnDef=\"symbol\">\n    <th mat-header-cell *matHeaderCellDef mat-sort-header sortActionDescription=\"Sort by symbol\">\n      Symbol\n    </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n</table>\n",
      styles: ["table {\n  width: 100%;\n}\n\nth.mat-sort-header-sorted {\n  color: black;\n}\n"]
    }]
  }],
  propDecorators: {
    sort: [{
      type: ViewChild,
      args: [MatSort]
    }]
  }
});

class TableStickyColumnsExample {
  displayedColumns = ['name', 'position', 'weight', 'symbol', 'position', 'weight', 'symbol', 'star'];
  dataSource = ELEMENT_DATA$h;
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableStickyColumnsExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableStickyColumnsExample,
    isStandalone: true,
    selector: "table-sticky-columns-example",
    ngImport: i0,
    template: "<section class=\"example-container mat-shadow-2\" tabindex=\"0\">\n  <table mat-table [dataSource]=\"dataSource\">\n\n    <!-- Name Column -->\n    <ng-container matColumnDef=\"name\" sticky>\n      <th mat-header-cell *matHeaderCellDef> Name </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n    </ng-container>\n\n    <!-- Position Column -->\n    <ng-container matColumnDef=\"position\">\n      <th mat-header-cell *matHeaderCellDef> No. </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n    </ng-container>\n\n    <!-- Weight Column -->\n    <ng-container matColumnDef=\"weight\">\n      <th mat-header-cell *matHeaderCellDef> Weight </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n    </ng-container>\n\n    <!-- Symbol Column -->\n    <ng-container matColumnDef=\"symbol\">\n      <th mat-header-cell *matHeaderCellDef> Symbol </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n    </ng-container>\n\n    <!-- Star Column -->\n    <ng-container matColumnDef=\"star\" stickyEnd>\n      <th mat-header-cell *matHeaderCellDef aria-label=\"row actions\">&nbsp;</th>\n      <td mat-cell *matCellDef=\"let element\">\n        <mat-icon>more_vert</mat-icon>\n      </td>\n    </ng-container>\n\n    <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n    <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n  </table>\n</section>\n",
    styles: [".example-container {\n  height: 400px;\n  width: 550px;\n  max-width: 100%;\n  overflow: auto;\n}\n\ntable {\n  width: 800px;\n}\n\ntd.mat-column-star {\n  width: 20px;\n  padding-right: 8px;\n}\n\nth.mat-column-position, td.mat-column-position {\n  padding-left: 8px;\n}\n\n.mat-mdc-table-sticky-border-elem-right {\n  border-left: 1px solid #e0e0e0;\n}\n\n.mat-mdc-table-sticky-border-elem-left {\n  border-right: 1px solid #e0e0e0;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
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
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableStickyColumnsExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-sticky-columns-example',
      imports: [MatTableModule, MatIconModule],
      template: "<section class=\"example-container mat-shadow-2\" tabindex=\"0\">\n  <table mat-table [dataSource]=\"dataSource\">\n\n    <!-- Name Column -->\n    <ng-container matColumnDef=\"name\" sticky>\n      <th mat-header-cell *matHeaderCellDef> Name </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n    </ng-container>\n\n    <!-- Position Column -->\n    <ng-container matColumnDef=\"position\">\n      <th mat-header-cell *matHeaderCellDef> No. </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n    </ng-container>\n\n    <!-- Weight Column -->\n    <ng-container matColumnDef=\"weight\">\n      <th mat-header-cell *matHeaderCellDef> Weight </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n    </ng-container>\n\n    <!-- Symbol Column -->\n    <ng-container matColumnDef=\"symbol\">\n      <th mat-header-cell *matHeaderCellDef> Symbol </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n    </ng-container>\n\n    <!-- Star Column -->\n    <ng-container matColumnDef=\"star\" stickyEnd>\n      <th mat-header-cell *matHeaderCellDef aria-label=\"row actions\">&nbsp;</th>\n      <td mat-cell *matCellDef=\"let element\">\n        <mat-icon>more_vert</mat-icon>\n      </td>\n    </ng-container>\n\n    <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n    <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n  </table>\n</section>\n",
      styles: [".example-container {\n  height: 400px;\n  width: 550px;\n  max-width: 100%;\n  overflow: auto;\n}\n\ntable {\n  width: 800px;\n}\n\ntd.mat-column-star {\n  width: 20px;\n  padding-right: 8px;\n}\n\nth.mat-column-position, td.mat-column-position {\n  padding-left: 8px;\n}\n\n.mat-mdc-table-sticky-border-elem-right {\n  border-left: 1px solid #e0e0e0;\n}\n\n.mat-mdc-table-sticky-border-elem-left {\n  border-right: 1px solid #e0e0e0;\n}\n"]
    }]
  }]
});
const ELEMENT_DATA$h = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H'
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He'
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li'
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be'
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B'
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C'
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N'
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O'
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F'
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne'
}];

class TableStickyComplexFlexExample {
  displayedColumns = [];
  dataSource = ELEMENT_DATA$g;
  tables = [0];
  constructor() {
    this.displayedColumns.length = 24;
    this.displayedColumns.fill('filler');
    this.displayedColumns[0] = 'position';
    this.displayedColumns[1] = 'name';
    this.displayedColumns[22] = 'weight';
    this.displayedColumns[23] = 'symbol';
  }
  isSticky(buttonToggleGroup, id) {
    return (buttonToggleGroup.value || []).indexOf(id) !== -1;
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableStickyComplexFlexExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "17.0.0",
    version: "22.4.0-next.1",
    type: TableStickyComplexFlexExample,
    isStandalone: true,
    selector: "table-sticky-complex-flex-example",
    ngImport: i0,
    template: "<div>\n  <button matButton=\"elevated\" (click)=\"tables.push(tables.length)\">Add table</button>\n  <button matButton=\"elevated\" (click)=\"tables.pop()\">Remove table</button>\n</div>\n\n<div>\n  Sticky Headers:\n  <mat-button-toggle-group multiple [value]=\"['header-1']\"\n                           #stickyHeaders=\"matButtonToggleGroup\"\n                           class=\"example-sticky-toggle-group\">\n    <mat-button-toggle value=\"header-1\"> Row 1 </mat-button-toggle>\n    <mat-button-toggle value=\"header-2\"> Row 2 </mat-button-toggle>\n  </mat-button-toggle-group>\n</div>\n\n<div>\n  Sticky Footers:\n  <mat-button-toggle-group multiple [value]=\"['footer-1']\"\n                           #stickyFooters=\"matButtonToggleGroup\"\n                           class=\"example-sticky-toggle-group\">\n    <mat-button-toggle value=\"footer-1\"> Row 1 </mat-button-toggle>\n    <mat-button-toggle value=\"footer-2\"> Row 2 </mat-button-toggle>\n  </mat-button-toggle-group>\n</div>\n\n<div>\n  Sticky Columns:\n  <mat-button-toggle-group multiple [value]=\"['position', 'symbol']\"\n                           #stickyColumns=\"matButtonToggleGroup\"\n                           class=\"example-sticky-toggle-group\">\n    <mat-button-toggle value=\"position\"> Position </mat-button-toggle>\n    <mat-button-toggle value=\"name\"> Name </mat-button-toggle>\n    <mat-button-toggle value=\"weight\"> Weight </mat-button-toggle>\n    <mat-button-toggle value=\"symbol\"> Symbol </mat-button-toggle>\n  </mat-button-toggle-group>\n</div>\n\n<section class=\"example-container mat-shadow-2\" tabindex=\"0\">\n  @for (table of tables; track table) {\n    <mat-table [dataSource]=\"dataSource\">\n      <ng-container matColumnDef=\"position\" [sticky]=\"isSticky(stickyColumns, 'position')\">\n        <mat-header-cell *matHeaderCellDef> Position </mat-header-cell>\n        <mat-cell *matCellDef=\"let element\"> {{element.position}} </mat-cell>\n        <mat-footer-cell *matFooterCellDef> Position Footer </mat-footer-cell>\n      </ng-container>\n\n      <ng-container matColumnDef=\"name\" [sticky]=\"isSticky(stickyColumns, 'name')\">\n        <mat-header-cell *matHeaderCellDef> Name </mat-header-cell>\n        <mat-cell *matCellDef=\"let element\"> {{element.name}} </mat-cell>\n        <mat-footer-cell *matFooterCellDef> Name Footer </mat-footer-cell>\n      </ng-container>\n\n      <ng-container matColumnDef=\"weight\" [stickyEnd]=\"isSticky(stickyColumns, 'weight')\">\n        <mat-header-cell *matHeaderCellDef> Weight </mat-header-cell>\n        <mat-cell *matCellDef=\"let element\"> {{element.weight}} </mat-cell>\n        <mat-footer-cell *matFooterCellDef> Weight Footer </mat-footer-cell>\n      </ng-container>\n\n      <ng-container matColumnDef=\"symbol\" [stickyEnd]=\"isSticky(stickyColumns, 'symbol')\">\n        <mat-header-cell *matHeaderCellDef> Symbol </mat-header-cell>\n        <mat-cell *matCellDef=\"let element\"> {{element.symbol}} </mat-cell>\n        <mat-footer-cell *matFooterCellDef> Symbol Footer </mat-footer-cell>\n      </ng-container>\n\n      <ng-container matColumnDef=\"filler\">\n        <mat-header-cell *matHeaderCellDef> Filler header cell </mat-header-cell>\n        <mat-cell *matCellDef=\"let element\"> Filler data cell </mat-cell>\n        <mat-footer-cell *matFooterCellDef> Filler footer cell </mat-footer-cell>\n      </ng-container>\n\n      <mat-header-row *matHeaderRowDef=\"displayedColumns; sticky: isSticky(stickyHeaders, 'header-1')\"></mat-header-row>\n      <mat-header-row *matHeaderRowDef=\"displayedColumns; sticky: isSticky(stickyHeaders, 'header-2')\"></mat-header-row>\n\n      <mat-row *matRowDef=\"let row; columns: displayedColumns;\"></mat-row>\n\n      <mat-footer-row *matFooterRowDef=\"displayedColumns; sticky: isSticky(stickyFooters, 'footer-1')\"></mat-footer-row>\n      <mat-footer-row *matFooterRowDef=\"displayedColumns; sticky: isSticky(stickyFooters, 'footer-2')\"></mat-footer-row>\n    </mat-table>\n  }\n</section>\n",
    styles: [".example-container {\n  height: 400px;\n  overflow: auto;\n}\n\n.mat-mdc-table-sticky {\n  background: #59abfd;\n  opacity: 1;\n}\n\n.example-sticky-toggle-group {\n  margin: 8px;\n}\n\n.mat-column-filler {\n  padding: 0 8px;\n  font-size: 10px;\n  text-align: center;\n}\n\n.mat-mdc-header-cell, .mat-mdc-footer-cell, .mat-mdc-cell {\n  min-width: 80px;\n  box-sizing: border-box;\n}\n\n.mat-mdc-header-row, .mat-mdc-footer-row, .mat-mdc-row {\n  min-width: 1920px; /* 24 columns, 80px each */\n}\n\n.mat-mdc-table-sticky-border-elem-top {\n  border-bottom: 2px solid midnightblue;\n}\n\n.mat-mdc-table-sticky-border-elem-right {\n  border-left: 2px solid midnightblue;\n}\n\n.mat-mdc-table-sticky-border-elem-bottom {\n  border-top: 2px solid midnightblue;\n}\n\n.mat-mdc-table-sticky-border-elem-left {\n  border-right: 2px solid midnightblue;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatButtonModule
    }, {
      kind: "component",
      type: i1$1.MatButton,
      selector: "    button[matButton], a[matButton], button[mat-button], button[mat-raised-button],    button[mat-flat-button], button[mat-stroked-button], a[mat-button], a[mat-raised-button],    a[mat-flat-button], a[mat-stroked-button]  ",
      inputs: ["matButton"],
      exportAs: ["matButton", "matAnchor"]
    }, {
      kind: "ngmodule",
      type: MatButtonToggleModule
    }, {
      kind: "directive",
      type: i1$6.MatButtonToggleGroup,
      selector: "mat-button-toggle-group",
      inputs: ["appearance", "name", "vertical", "value", "multiple", "disabled", "disabledInteractive", "hideSingleSelectionIndicator", "hideMultipleSelectionIndicator"],
      outputs: ["valueChange", "change"],
      exportAs: ["matButtonToggleGroup"]
    }, {
      kind: "component",
      type: i1$6.MatButtonToggle,
      selector: "mat-button-toggle",
      inputs: ["aria-label", "aria-labelledby", "id", "name", "value", "tabIndex", "disableRipple", "appearance", "checked", "disabled", "disabledInteractive"],
      outputs: ["change"],
      exportAs: ["matButtonToggle"]
    }, {
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatFooterCellDef,
      selector: "[matFooterCellDef]"
    }, {
      kind: "directive",
      type: i1.MatFooterRowDef,
      selector: "[matFooterRowDef]",
      inputs: ["matFooterRowDef", "matFooterRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "directive",
      type: i1.MatFooterCell,
      selector: "mat-footer-cell, td[mat-footer-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }, {
      kind: "component",
      type: i1.MatFooterRow,
      selector: "mat-footer-row, tr[mat-footer-row]",
      exportAs: ["matFooterRow"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableStickyComplexFlexExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-sticky-complex-flex-example',
      imports: [MatButtonModule, MatButtonToggleModule, MatTableModule],
      template: "<div>\n  <button matButton=\"elevated\" (click)=\"tables.push(tables.length)\">Add table</button>\n  <button matButton=\"elevated\" (click)=\"tables.pop()\">Remove table</button>\n</div>\n\n<div>\n  Sticky Headers:\n  <mat-button-toggle-group multiple [value]=\"['header-1']\"\n                           #stickyHeaders=\"matButtonToggleGroup\"\n                           class=\"example-sticky-toggle-group\">\n    <mat-button-toggle value=\"header-1\"> Row 1 </mat-button-toggle>\n    <mat-button-toggle value=\"header-2\"> Row 2 </mat-button-toggle>\n  </mat-button-toggle-group>\n</div>\n\n<div>\n  Sticky Footers:\n  <mat-button-toggle-group multiple [value]=\"['footer-1']\"\n                           #stickyFooters=\"matButtonToggleGroup\"\n                           class=\"example-sticky-toggle-group\">\n    <mat-button-toggle value=\"footer-1\"> Row 1 </mat-button-toggle>\n    <mat-button-toggle value=\"footer-2\"> Row 2 </mat-button-toggle>\n  </mat-button-toggle-group>\n</div>\n\n<div>\n  Sticky Columns:\n  <mat-button-toggle-group multiple [value]=\"['position', 'symbol']\"\n                           #stickyColumns=\"matButtonToggleGroup\"\n                           class=\"example-sticky-toggle-group\">\n    <mat-button-toggle value=\"position\"> Position </mat-button-toggle>\n    <mat-button-toggle value=\"name\"> Name </mat-button-toggle>\n    <mat-button-toggle value=\"weight\"> Weight </mat-button-toggle>\n    <mat-button-toggle value=\"symbol\"> Symbol </mat-button-toggle>\n  </mat-button-toggle-group>\n</div>\n\n<section class=\"example-container mat-shadow-2\" tabindex=\"0\">\n  @for (table of tables; track table) {\n    <mat-table [dataSource]=\"dataSource\">\n      <ng-container matColumnDef=\"position\" [sticky]=\"isSticky(stickyColumns, 'position')\">\n        <mat-header-cell *matHeaderCellDef> Position </mat-header-cell>\n        <mat-cell *matCellDef=\"let element\"> {{element.position}} </mat-cell>\n        <mat-footer-cell *matFooterCellDef> Position Footer </mat-footer-cell>\n      </ng-container>\n\n      <ng-container matColumnDef=\"name\" [sticky]=\"isSticky(stickyColumns, 'name')\">\n        <mat-header-cell *matHeaderCellDef> Name </mat-header-cell>\n        <mat-cell *matCellDef=\"let element\"> {{element.name}} </mat-cell>\n        <mat-footer-cell *matFooterCellDef> Name Footer </mat-footer-cell>\n      </ng-container>\n\n      <ng-container matColumnDef=\"weight\" [stickyEnd]=\"isSticky(stickyColumns, 'weight')\">\n        <mat-header-cell *matHeaderCellDef> Weight </mat-header-cell>\n        <mat-cell *matCellDef=\"let element\"> {{element.weight}} </mat-cell>\n        <mat-footer-cell *matFooterCellDef> Weight Footer </mat-footer-cell>\n      </ng-container>\n\n      <ng-container matColumnDef=\"symbol\" [stickyEnd]=\"isSticky(stickyColumns, 'symbol')\">\n        <mat-header-cell *matHeaderCellDef> Symbol </mat-header-cell>\n        <mat-cell *matCellDef=\"let element\"> {{element.symbol}} </mat-cell>\n        <mat-footer-cell *matFooterCellDef> Symbol Footer </mat-footer-cell>\n      </ng-container>\n\n      <ng-container matColumnDef=\"filler\">\n        <mat-header-cell *matHeaderCellDef> Filler header cell </mat-header-cell>\n        <mat-cell *matCellDef=\"let element\"> Filler data cell </mat-cell>\n        <mat-footer-cell *matFooterCellDef> Filler footer cell </mat-footer-cell>\n      </ng-container>\n\n      <mat-header-row *matHeaderRowDef=\"displayedColumns; sticky: isSticky(stickyHeaders, 'header-1')\"></mat-header-row>\n      <mat-header-row *matHeaderRowDef=\"displayedColumns; sticky: isSticky(stickyHeaders, 'header-2')\"></mat-header-row>\n\n      <mat-row *matRowDef=\"let row; columns: displayedColumns;\"></mat-row>\n\n      <mat-footer-row *matFooterRowDef=\"displayedColumns; sticky: isSticky(stickyFooters, 'footer-1')\"></mat-footer-row>\n      <mat-footer-row *matFooterRowDef=\"displayedColumns; sticky: isSticky(stickyFooters, 'footer-2')\"></mat-footer-row>\n    </mat-table>\n  }\n</section>\n",
      styles: [".example-container {\n  height: 400px;\n  overflow: auto;\n}\n\n.mat-mdc-table-sticky {\n  background: #59abfd;\n  opacity: 1;\n}\n\n.example-sticky-toggle-group {\n  margin: 8px;\n}\n\n.mat-column-filler {\n  padding: 0 8px;\n  font-size: 10px;\n  text-align: center;\n}\n\n.mat-mdc-header-cell, .mat-mdc-footer-cell, .mat-mdc-cell {\n  min-width: 80px;\n  box-sizing: border-box;\n}\n\n.mat-mdc-header-row, .mat-mdc-footer-row, .mat-mdc-row {\n  min-width: 1920px; /* 24 columns, 80px each */\n}\n\n.mat-mdc-table-sticky-border-elem-top {\n  border-bottom: 2px solid midnightblue;\n}\n\n.mat-mdc-table-sticky-border-elem-right {\n  border-left: 2px solid midnightblue;\n}\n\n.mat-mdc-table-sticky-border-elem-bottom {\n  border-top: 2px solid midnightblue;\n}\n\n.mat-mdc-table-sticky-border-elem-left {\n  border-right: 2px solid midnightblue;\n}\n"]
    }]
  }],
  ctorParameters: () => []
});
const ELEMENT_DATA$g = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H'
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He'
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li'
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be'
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B'
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C'
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N'
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O'
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F'
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne'
}];

class TableStickyComplexExample {
  displayedColumns = [];
  dataSource = ELEMENT_DATA$f;
  tables = [0];
  constructor() {
    this.displayedColumns.length = 24;
    this.displayedColumns.fill('filler');
    this.displayedColumns[0] = 'position';
    this.displayedColumns[1] = 'name';
    this.displayedColumns[22] = 'weight';
    this.displayedColumns[23] = 'symbol';
  }
  isSticky(buttonToggleGroup, id) {
    return (buttonToggleGroup.value || []).indexOf(id) !== -1;
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableStickyComplexExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "17.0.0",
    version: "22.4.0-next.1",
    type: TableStickyComplexExample,
    isStandalone: true,
    selector: "table-sticky-complex-example",
    ngImport: i0,
    template: "<div>\n  <button matButton=\"elevated\" (click)=\"tables.push(tables.length)\">Add table</button>\n  <button matButton=\"elevated\" (click)=\"tables.pop()\">Remove table</button>\n</div>\n\n<div>\n  Sticky Headers:\n  <mat-button-toggle-group multiple [value]=\"['header-1']\"\n                           #stickyHeaders=\"matButtonToggleGroup\"\n                           class=\"example-sticky-toggle-group\">\n    <mat-button-toggle value=\"header-1\"> Row 1 </mat-button-toggle>\n    <mat-button-toggle value=\"header-2\"> Row 2 </mat-button-toggle>\n  </mat-button-toggle-group>\n</div>\n\n<div>\n  Sticky Footers:\n  <mat-button-toggle-group multiple [value]=\"['footer-1']\"\n                           #stickyFooters=\"matButtonToggleGroup\"\n                           class=\"example-sticky-toggle-group\">\n    <mat-button-toggle value=\"footer-1\"> Row 1 </mat-button-toggle>\n    <mat-button-toggle value=\"footer-2\"> Row 2 </mat-button-toggle>\n  </mat-button-toggle-group>\n</div>\n\n<div>\n  Sticky Columns:\n  <mat-button-toggle-group multiple [value]=\"['position', 'symbol']\"\n                           #stickyColumns=\"matButtonToggleGroup\"\n                           class=\"example-sticky-toggle-group\">\n    <mat-button-toggle value=\"position\"> Position </mat-button-toggle>\n    <mat-button-toggle value=\"name\"> Name </mat-button-toggle>\n    <mat-button-toggle value=\"weight\"> Weight </mat-button-toggle>\n    <mat-button-toggle value=\"symbol\"> Symbol </mat-button-toggle>\n  </mat-button-toggle-group>\n</div>\n\n<section class=\"example-container mat-shadow-2\" tabindex=\"0\">\n  @for (table of tables; track table) {\n    <table mat-table [dataSource]=\"dataSource\">\n      <ng-container matColumnDef=\"position\" [sticky]=\"isSticky(stickyColumns, 'position')\">\n        <th mat-header-cell *matHeaderCellDef> Position </th>\n        <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n        <td mat-footer-cell *matFooterCellDef> Position Footer </td>\n      </ng-container>\n\n      <ng-container matColumnDef=\"name\" [sticky]=\"isSticky(stickyColumns, 'name')\">\n        <th mat-header-cell *matHeaderCellDef> Name </th>\n        <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n        <td mat-footer-cell *matFooterCellDef> Name Footer </td>\n      </ng-container>\n\n      <ng-container matColumnDef=\"weight\" [stickyEnd]=\"isSticky(stickyColumns, 'weight')\">\n        <th mat-header-cell *matHeaderCellDef> Weight </th>\n        <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n        <td mat-footer-cell *matFooterCellDef> Weight Footer </td>\n      </ng-container>\n\n      <ng-container matColumnDef=\"symbol\" [stickyEnd]=\"isSticky(stickyColumns, 'symbol')\">\n        <th mat-header-cell *matHeaderCellDef> Symbol </th>\n        <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n        <td mat-footer-cell *matFooterCellDef> Symbol Footer </td>\n      </ng-container>\n\n      <ng-container matColumnDef=\"filler\">\n        <th mat-header-cell *matHeaderCellDef> Filler header cell </th>\n        <td mat-cell *matCellDef=\"let element\"> Filler data cell </td>\n        <td mat-footer-cell *matFooterCellDef> Filler footer cell </td>\n      </ng-container>\n\n      <tr mat-header-row *matHeaderRowDef=\"displayedColumns; sticky: isSticky(stickyHeaders, 'header-1')\"></tr>\n      <tr mat-header-row *matHeaderRowDef=\"displayedColumns; sticky: isSticky(stickyHeaders, 'header-2')\"></tr>\n\n      <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n\n      <tr mat-footer-row *matFooterRowDef=\"displayedColumns; sticky: isSticky(stickyFooters, 'footer-1')\"></tr>\n      <tr mat-footer-row *matFooterRowDef=\"displayedColumns; sticky: isSticky(stickyFooters, 'footer-2')\"></tr>\n    </table>\n  }\n</section>\n",
    styles: [".example-container {\n  height: 400px;\n  overflow: auto;\n}\n\n.mat-mdc-table-sticky {\n  background: #59abfd;\n  opacity: 1;\n}\n\n.example-sticky-toggle-group {\n  margin: 8px;\n}\n\n.mat-column-filler {\n  padding: 0 8px;\n  font-size: 10px;\n  text-align: center;\n}\n\n.mat-mdc-header-cell, .mat-mdc-footer-cell, .mat-mdc-cell {\n  min-width: 80px;\n  box-sizing: border-box;\n}\n\n.mat-mdc-table-sticky-border-elem-top {\n  border-bottom: 2px solid midnightblue;\n}\n\n.mat-mdc-table-sticky-border-elem-right {\n  border-left: 2px solid midnightblue;\n}\n\n.mat-mdc-table-sticky-border-elem-bottom {\n  border-top: 2px solid midnightblue;\n}\n\n.mat-mdc-table-sticky-border-elem-left {\n  border-right: 2px solid midnightblue;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatButtonModule
    }, {
      kind: "component",
      type: i1$1.MatButton,
      selector: "    button[matButton], a[matButton], button[mat-button], button[mat-raised-button],    button[mat-flat-button], button[mat-stroked-button], a[mat-button], a[mat-raised-button],    a[mat-flat-button], a[mat-stroked-button]  ",
      inputs: ["matButton"],
      exportAs: ["matButton", "matAnchor"]
    }, {
      kind: "ngmodule",
      type: MatButtonToggleModule
    }, {
      kind: "directive",
      type: i1$6.MatButtonToggleGroup,
      selector: "mat-button-toggle-group",
      inputs: ["appearance", "name", "vertical", "value", "multiple", "disabled", "disabledInteractive", "hideSingleSelectionIndicator", "hideMultipleSelectionIndicator"],
      outputs: ["valueChange", "change"],
      exportAs: ["matButtonToggleGroup"]
    }, {
      kind: "component",
      type: i1$6.MatButtonToggle,
      selector: "mat-button-toggle",
      inputs: ["aria-label", "aria-labelledby", "id", "name", "value", "tabIndex", "disableRipple", "appearance", "checked", "disabled", "disabledInteractive"],
      outputs: ["change"],
      exportAs: ["matButtonToggle"]
    }, {
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatFooterCellDef,
      selector: "[matFooterCellDef]"
    }, {
      kind: "directive",
      type: i1.MatFooterRowDef,
      selector: "[matFooterRowDef]",
      inputs: ["matFooterRowDef", "matFooterRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "directive",
      type: i1.MatFooterCell,
      selector: "mat-footer-cell, td[mat-footer-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }, {
      kind: "component",
      type: i1.MatFooterRow,
      selector: "mat-footer-row, tr[mat-footer-row]",
      exportAs: ["matFooterRow"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableStickyComplexExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-sticky-complex-example',
      imports: [MatButtonModule, MatButtonToggleModule, MatTableModule],
      template: "<div>\n  <button matButton=\"elevated\" (click)=\"tables.push(tables.length)\">Add table</button>\n  <button matButton=\"elevated\" (click)=\"tables.pop()\">Remove table</button>\n</div>\n\n<div>\n  Sticky Headers:\n  <mat-button-toggle-group multiple [value]=\"['header-1']\"\n                           #stickyHeaders=\"matButtonToggleGroup\"\n                           class=\"example-sticky-toggle-group\">\n    <mat-button-toggle value=\"header-1\"> Row 1 </mat-button-toggle>\n    <mat-button-toggle value=\"header-2\"> Row 2 </mat-button-toggle>\n  </mat-button-toggle-group>\n</div>\n\n<div>\n  Sticky Footers:\n  <mat-button-toggle-group multiple [value]=\"['footer-1']\"\n                           #stickyFooters=\"matButtonToggleGroup\"\n                           class=\"example-sticky-toggle-group\">\n    <mat-button-toggle value=\"footer-1\"> Row 1 </mat-button-toggle>\n    <mat-button-toggle value=\"footer-2\"> Row 2 </mat-button-toggle>\n  </mat-button-toggle-group>\n</div>\n\n<div>\n  Sticky Columns:\n  <mat-button-toggle-group multiple [value]=\"['position', 'symbol']\"\n                           #stickyColumns=\"matButtonToggleGroup\"\n                           class=\"example-sticky-toggle-group\">\n    <mat-button-toggle value=\"position\"> Position </mat-button-toggle>\n    <mat-button-toggle value=\"name\"> Name </mat-button-toggle>\n    <mat-button-toggle value=\"weight\"> Weight </mat-button-toggle>\n    <mat-button-toggle value=\"symbol\"> Symbol </mat-button-toggle>\n  </mat-button-toggle-group>\n</div>\n\n<section class=\"example-container mat-shadow-2\" tabindex=\"0\">\n  @for (table of tables; track table) {\n    <table mat-table [dataSource]=\"dataSource\">\n      <ng-container matColumnDef=\"position\" [sticky]=\"isSticky(stickyColumns, 'position')\">\n        <th mat-header-cell *matHeaderCellDef> Position </th>\n        <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n        <td mat-footer-cell *matFooterCellDef> Position Footer </td>\n      </ng-container>\n\n      <ng-container matColumnDef=\"name\" [sticky]=\"isSticky(stickyColumns, 'name')\">\n        <th mat-header-cell *matHeaderCellDef> Name </th>\n        <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n        <td mat-footer-cell *matFooterCellDef> Name Footer </td>\n      </ng-container>\n\n      <ng-container matColumnDef=\"weight\" [stickyEnd]=\"isSticky(stickyColumns, 'weight')\">\n        <th mat-header-cell *matHeaderCellDef> Weight </th>\n        <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n        <td mat-footer-cell *matFooterCellDef> Weight Footer </td>\n      </ng-container>\n\n      <ng-container matColumnDef=\"symbol\" [stickyEnd]=\"isSticky(stickyColumns, 'symbol')\">\n        <th mat-header-cell *matHeaderCellDef> Symbol </th>\n        <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n        <td mat-footer-cell *matFooterCellDef> Symbol Footer </td>\n      </ng-container>\n\n      <ng-container matColumnDef=\"filler\">\n        <th mat-header-cell *matHeaderCellDef> Filler header cell </th>\n        <td mat-cell *matCellDef=\"let element\"> Filler data cell </td>\n        <td mat-footer-cell *matFooterCellDef> Filler footer cell </td>\n      </ng-container>\n\n      <tr mat-header-row *matHeaderRowDef=\"displayedColumns; sticky: isSticky(stickyHeaders, 'header-1')\"></tr>\n      <tr mat-header-row *matHeaderRowDef=\"displayedColumns; sticky: isSticky(stickyHeaders, 'header-2')\"></tr>\n\n      <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n\n      <tr mat-footer-row *matFooterRowDef=\"displayedColumns; sticky: isSticky(stickyFooters, 'footer-1')\"></tr>\n      <tr mat-footer-row *matFooterRowDef=\"displayedColumns; sticky: isSticky(stickyFooters, 'footer-2')\"></tr>\n    </table>\n  }\n</section>\n",
      styles: [".example-container {\n  height: 400px;\n  overflow: auto;\n}\n\n.mat-mdc-table-sticky {\n  background: #59abfd;\n  opacity: 1;\n}\n\n.example-sticky-toggle-group {\n  margin: 8px;\n}\n\n.mat-column-filler {\n  padding: 0 8px;\n  font-size: 10px;\n  text-align: center;\n}\n\n.mat-mdc-header-cell, .mat-mdc-footer-cell, .mat-mdc-cell {\n  min-width: 80px;\n  box-sizing: border-box;\n}\n\n.mat-mdc-table-sticky-border-elem-top {\n  border-bottom: 2px solid midnightblue;\n}\n\n.mat-mdc-table-sticky-border-elem-right {\n  border-left: 2px solid midnightblue;\n}\n\n.mat-mdc-table-sticky-border-elem-bottom {\n  border-top: 2px solid midnightblue;\n}\n\n.mat-mdc-table-sticky-border-elem-left {\n  border-right: 2px solid midnightblue;\n}\n"]
    }]
  }],
  ctorParameters: () => []
});
const ELEMENT_DATA$f = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H'
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He'
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li'
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be'
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B'
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C'
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N'
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O'
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F'
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne'
}];

class TableStickyFooterExample {
  displayedColumns = ['item', 'cost'];
  transactions = [{
    item: 'Beach ball',
    cost: 4
  }, {
    item: 'Towel',
    cost: 5
  }, {
    item: 'Frisbee',
    cost: 2
  }, {
    item: 'Sunscreen',
    cost: 4
  }, {
    item: 'Cooler',
    cost: 25
  }, {
    item: 'Swim suit',
    cost: 15
  }];
  getTotalCost() {
    return this.transactions.map(t => t.cost).reduce((acc, value) => acc + value, 0);
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableStickyFooterExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableStickyFooterExample,
    isStandalone: true,
    selector: "table-sticky-footer-example",
    ngImport: i0,
    template: "<section class=\"example-container mat-shadow-2\" tabindex=\"0\">\n  <table mat-table [dataSource]=\"transactions\">\n    <!-- Item Column -->\n    <ng-container matColumnDef=\"item\">\n      <th mat-header-cell *matHeaderCellDef> Item </th>\n      <td mat-cell *matCellDef=\"let transaction\"> {{transaction.item}} </td>\n      <td mat-footer-cell *matFooterCellDef> Total </td>\n    </ng-container>\n\n    <!-- Cost Column -->\n    <ng-container matColumnDef=\"cost\">\n      <th mat-header-cell *matHeaderCellDef> Cost </th>\n      <td mat-cell *matCellDef=\"let transaction\"> {{transaction.cost | currency}} </td>\n      <td mat-footer-cell *matFooterCellDef> {{getTotalCost() | currency}} </td>\n    </ng-container>\n\n    <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n    <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n    <tr mat-footer-row *matFooterRowDef=\"displayedColumns; sticky: true\"></tr>\n  </table>\n</section>\n",
    styles: [".example-container {\n  height: 270px;\n  overflow: auto;\n}\n\ntable {\n  width: 100%;\n}\n\ntr.mat-mdc-footer-row {\n  font-weight: bold;\n}\n\n.mat-mdc-table-sticky {\n  border-top: 1px solid #e0e0e0;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatFooterCellDef,
      selector: "[matFooterCellDef]"
    }, {
      kind: "directive",
      type: i1.MatFooterRowDef,
      selector: "[matFooterRowDef]",
      inputs: ["matFooterRowDef", "matFooterRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "directive",
      type: i1.MatFooterCell,
      selector: "mat-footer-cell, td[mat-footer-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }, {
      kind: "component",
      type: i1.MatFooterRow,
      selector: "mat-footer-row, tr[mat-footer-row]",
      exportAs: ["matFooterRow"]
    }, {
      kind: "pipe",
      type: CurrencyPipe,
      name: "currency"
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableStickyFooterExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-sticky-footer-example',
      imports: [MatTableModule, CurrencyPipe],
      template: "<section class=\"example-container mat-shadow-2\" tabindex=\"0\">\n  <table mat-table [dataSource]=\"transactions\">\n    <!-- Item Column -->\n    <ng-container matColumnDef=\"item\">\n      <th mat-header-cell *matHeaderCellDef> Item </th>\n      <td mat-cell *matCellDef=\"let transaction\"> {{transaction.item}} </td>\n      <td mat-footer-cell *matFooterCellDef> Total </td>\n    </ng-container>\n\n    <!-- Cost Column -->\n    <ng-container matColumnDef=\"cost\">\n      <th mat-header-cell *matHeaderCellDef> Cost </th>\n      <td mat-cell *matCellDef=\"let transaction\"> {{transaction.cost | currency}} </td>\n      <td mat-footer-cell *matFooterCellDef> {{getTotalCost() | currency}} </td>\n    </ng-container>\n\n    <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n    <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n    <tr mat-footer-row *matFooterRowDef=\"displayedColumns; sticky: true\"></tr>\n  </table>\n</section>\n",
      styles: [".example-container {\n  height: 270px;\n  overflow: auto;\n}\n\ntable {\n  width: 100%;\n}\n\ntr.mat-mdc-footer-row {\n  font-weight: bold;\n}\n\n.mat-mdc-table-sticky {\n  border-top: 1px solid #e0e0e0;\n}\n"]
    }]
  }]
});

class TableStickyHeaderExample {
  displayedColumns = ['position', 'name', 'weight', 'symbol'];
  dataSource = ELEMENT_DATA$e;
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableStickyHeaderExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableStickyHeaderExample,
    isStandalone: true,
    selector: "table-sticky-header-example",
    ngImport: i0,
    template: "<section class=\"example-container mat-shadow-2\" tabindex=\"0\">\n  <table mat-table [dataSource]=\"dataSource\">\n\n    <!-- Position Column -->\n    <ng-container matColumnDef=\"position\">\n      <th mat-header-cell *matHeaderCellDef> No. </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n    </ng-container>\n\n    <!-- Name Column -->\n    <ng-container matColumnDef=\"name\">\n      <th mat-header-cell *matHeaderCellDef> Name </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n    </ng-container>\n\n    <!-- Weight Column -->\n    <ng-container matColumnDef=\"weight\">\n      <th mat-header-cell *matHeaderCellDef> Weight </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n    </ng-container>\n\n    <!-- Symbol Column -->\n    <ng-container matColumnDef=\"symbol\">\n      <th mat-header-cell *matHeaderCellDef> Symbol </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n    </ng-container>\n\n    <tr mat-header-row *matHeaderRowDef=\"displayedColumns; sticky: true\"></tr>\n    <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n  </table>\n</section>\n",
    styles: [".example-container {\n  height: 400px;\n  overflow: auto;\n}\n\ntable {\n  width: 100%;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableStickyHeaderExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-sticky-header-example',
      imports: [MatTableModule],
      template: "<section class=\"example-container mat-shadow-2\" tabindex=\"0\">\n  <table mat-table [dataSource]=\"dataSource\">\n\n    <!-- Position Column -->\n    <ng-container matColumnDef=\"position\">\n      <th mat-header-cell *matHeaderCellDef> No. </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n    </ng-container>\n\n    <!-- Name Column -->\n    <ng-container matColumnDef=\"name\">\n      <th mat-header-cell *matHeaderCellDef> Name </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n    </ng-container>\n\n    <!-- Weight Column -->\n    <ng-container matColumnDef=\"weight\">\n      <th mat-header-cell *matHeaderCellDef> Weight </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n    </ng-container>\n\n    <!-- Symbol Column -->\n    <ng-container matColumnDef=\"symbol\">\n      <th mat-header-cell *matHeaderCellDef> Symbol </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n    </ng-container>\n\n    <tr mat-header-row *matHeaderRowDef=\"displayedColumns; sticky: true\"></tr>\n    <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n  </table>\n</section>\n",
      styles: [".example-container {\n  height: 400px;\n  overflow: auto;\n}\n\ntable {\n  width: 100%;\n}\n"]
    }]
  }]
});
const ELEMENT_DATA$e = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H'
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He'
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li'
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be'
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B'
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C'
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N'
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O'
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F'
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne'
}];

const ELEMENT_DATA$d = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H'
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He'
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li'
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be'
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B'
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C'
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N'
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O'
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F'
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne'
}];
class TableTextColumnAdvancedExample {
  displayedColumns = ['position', 'name', 'weight', 'symbol'];
  dataSource = new MatTableDataSource(ELEMENT_DATA$d);
  headerText = '';
  decimalPipe = new DecimalPipe('en-US');
  getWeight = data => {
    const result = this.decimalPipe.transform(data.weight, '1.0-2');
    return result === null ? '' : result;
  };
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableTextColumnAdvancedExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableTextColumnAdvancedExample,
    isStandalone: true,
    selector: "table-text-column-advanced-example",
    ngImport: i0,
    template: "<table mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2\">\n  <mat-text-column name=\"position\" [headerText]=\"headerText\"></mat-text-column>\n\n  <!-- Change the header text. -->\n  <mat-text-column name=\"name\" headerText=\"Element\"></mat-text-column>\n\n  <!-- Provide a data accessor for getting the cell text values. -->\n  <mat-text-column name=\"weight\" [dataAccessor]=\"getWeight\"></mat-text-column>\n\n  <!-- Justify the content of the cells to the cell end. -->\n  <mat-text-column name=\"symbol\" justify=\"end\"></mat-text-column>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n</table>\n",
    styles: ["table {\n  width: 100%;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }, {
      kind: "component",
      type: i1.MatTextColumn,
      selector: "mat-text-column"
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableTextColumnAdvancedExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-text-column-advanced-example',
      imports: [MatTableModule],
      template: "<table mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2\">\n  <mat-text-column name=\"position\" [headerText]=\"headerText\"></mat-text-column>\n\n  <!-- Change the header text. -->\n  <mat-text-column name=\"name\" headerText=\"Element\"></mat-text-column>\n\n  <!-- Provide a data accessor for getting the cell text values. -->\n  <mat-text-column name=\"weight\" [dataAccessor]=\"getWeight\"></mat-text-column>\n\n  <!-- Justify the content of the cells to the cell end. -->\n  <mat-text-column name=\"symbol\" justify=\"end\"></mat-text-column>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n</table>\n",
      styles: ["table {\n  width: 100%;\n}\n"]
    }]
  }]
});

const ELEMENT_DATA$c = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H'
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He'
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li'
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be'
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B'
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C'
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N'
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O'
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F'
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne'
}];
class TableTextColumnExample {
  displayedColumns = ['position', 'name', 'weight', 'symbol'];
  dataSource = ELEMENT_DATA$c;
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableTextColumnExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableTextColumnExample,
    isStandalone: true,
    selector: "table-text-column-example",
    ngImport: i0,
    template: "<table mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2\">\n  <mat-text-column name=\"position\"></mat-text-column>\n  <mat-text-column name=\"name\"></mat-text-column>\n  <mat-text-column name=\"weight\"></mat-text-column>\n  <mat-text-column name=\"symbol\"></mat-text-column>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n</table>\n",
    styles: ["table {\n  width: 100%;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }, {
      kind: "component",
      type: i1.MatTextColumn,
      selector: "mat-text-column"
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableTextColumnExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-text-column-example',
      imports: [MatTableModule],
      template: "<table mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2\">\n  <mat-text-column name=\"position\"></mat-text-column>\n  <mat-text-column name=\"name\"></mat-text-column>\n  <mat-text-column name=\"weight\"></mat-text-column>\n  <mat-text-column name=\"symbol\"></mat-text-column>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n</table>\n",
      styles: ["table {\n  width: 100%;\n}\n"]
    }]
  }]
});

const ELEMENT_DATA$b = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H'
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He'
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li'
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be'
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B'
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C'
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N'
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O'
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F'
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne'
}];
class TableWrappedExample {
  displayedColumns = ['position', 'name', 'weight', 'symbol'];
  dataSource = new MatTableDataSource(ELEMENT_DATA$b);
  sort;
  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
  }
  clearTable() {
    this.dataSource.data = [];
  }
  addData() {
    this.dataSource.data = ELEMENT_DATA$b;
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableWrappedExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableWrappedExample,
    isStandalone: true,
    selector: "table-wrapped-example",
    viewQueries: [{
      propertyName: "sort",
      first: true,
      predicate: ["sort"],
      descendants: true
    }],
    ngImport: i0,
    template: "<div>\n  <button matButton=\"elevated\" (click)=\"clearTable()\">Clear table</button>\n  <button matButton=\"elevated\" (click)=\"addData()\">Add data</button>\n</div>\n\n<wrapper-table [dataSource]=\"dataSource\" [columns]=\"displayedColumns\"\n               matSort #sort=\"matSort\">\n  <!-- Custom column definition to be provided to the wrapper table. -->\n  <ng-container matColumnDef=\"name\">\n    <th mat-header-cell *matHeaderCellDef> Name </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n  </ng-container>\n\n  <!-- Custom row definitions to be provided to the wrapper table. -->\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n\n  <!-- Row shown when there is no matching data that will be provided to the wrapper table. -->\n  <tr class=\"mat-row\" *matNoDataRow>\n    <td class=\"mat-cell\" colspan=\"4\">No data</td>\n  </tr>\n</wrapper-table>\n",
    styles: ["table {\n  width: 100%;\n}\n\nbutton {\n  margin: 0 8px 8px 0;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: i0.forwardRef(() => MatButtonModule)
    }, {
      kind: "component",
      type: i0.forwardRef(() => i1$1.MatButton),
      selector: "    button[matButton], a[matButton], button[mat-button], button[mat-raised-button],    button[mat-flat-button], button[mat-stroked-button], a[mat-button], a[mat-raised-button],    a[mat-flat-button], a[mat-stroked-button]  ",
      inputs: ["matButton"],
      exportAs: ["matButton", "matAnchor"]
    }, {
      kind: "component",
      type: i0.forwardRef(() => WrapperTable),
      selector: "wrapper-table",
      inputs: ["columns", "dataSource"]
    }, {
      kind: "ngmodule",
      type: i0.forwardRef(() => MatSortModule)
    }, {
      kind: "directive",
      type: i0.forwardRef(() => i1$4.MatSort),
      selector: "[matSort]",
      inputs: ["matSortActive", "matSortStart", "matSortDirection", "matSortDisableClear", "matSortDisabled"],
      outputs: ["matSortChange"],
      exportAs: ["matSort"]
    }, {
      kind: "ngmodule",
      type: i0.forwardRef(() => MatTableModule)
    }, {
      kind: "directive",
      type: i0.forwardRef(() => i1.MatHeaderCellDef),
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i0.forwardRef(() => i1.MatHeaderRowDef),
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i0.forwardRef(() => i1.MatColumnDef),
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i0.forwardRef(() => i1.MatCellDef),
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i0.forwardRef(() => i1.MatRowDef),
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i0.forwardRef(() => i1.MatHeaderCell),
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i0.forwardRef(() => i1.MatCell),
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i0.forwardRef(() => i1.MatHeaderRow),
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i0.forwardRef(() => i1.MatRow),
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }, {
      kind: "directive",
      type: i0.forwardRef(() => i1.MatNoDataRow),
      selector: "ng-template[matNoDataRow]"
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableWrappedExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-wrapped-example',
      imports: [MatButtonModule, forwardRef(() => WrapperTable), MatSortModule, MatTableModule],
      template: "<div>\n  <button matButton=\"elevated\" (click)=\"clearTable()\">Clear table</button>\n  <button matButton=\"elevated\" (click)=\"addData()\">Add data</button>\n</div>\n\n<wrapper-table [dataSource]=\"dataSource\" [columns]=\"displayedColumns\"\n               matSort #sort=\"matSort\">\n  <!-- Custom column definition to be provided to the wrapper table. -->\n  <ng-container matColumnDef=\"name\">\n    <th mat-header-cell *matHeaderCellDef> Name </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n  </ng-container>\n\n  <!-- Custom row definitions to be provided to the wrapper table. -->\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n\n  <!-- Row shown when there is no matching data that will be provided to the wrapper table. -->\n  <tr class=\"mat-row\" *matNoDataRow>\n    <td class=\"mat-cell\" colspan=\"4\">No data</td>\n  </tr>\n</wrapper-table>\n",
      styles: ["table {\n  width: 100%;\n}\n\nbutton {\n  margin: 0 8px 8px 0;\n}\n"]
    }]
  }],
  propDecorators: {
    sort: [{
      type: ViewChild,
      args: ['sort']
    }]
  }
});
class WrapperTable {
  headerRowDefs;
  rowDefs;
  columnDefs;
  noDataRow;
  table;
  columns = input.required(...(ngDevMode ? [{
    debugName: "columns"
  }] : []));
  dataSource = input.required(...(ngDevMode ? [{
    debugName: "dataSource"
  }] : []));
  ngAfterContentInit() {
    this.columnDefs.forEach(columnDef => this.table.addColumnDef(columnDef));
    this.rowDefs.forEach(rowDef => this.table.addRowDef(rowDef));
    this.headerRowDefs.forEach(headerRowDef => this.table.addHeaderRowDef(headerRowDef));
    this.table.setNoDataRow(this.noDataRow);
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: WrapperTable,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "17.1.0",
    version: "22.4.0-next.1",
    type: WrapperTable,
    isStandalone: true,
    selector: "wrapper-table",
    inputs: {
      columns: {
        classPropertyName: "columns",
        publicName: "columns",
        isSignal: true,
        isRequired: true,
        transformFunction: null
      },
      dataSource: {
        classPropertyName: "dataSource",
        publicName: "dataSource",
        isSignal: true,
        isRequired: true,
        transformFunction: null
      }
    },
    queries: [{
      propertyName: "noDataRow",
      first: true,
      predicate: MatNoDataRow,
      descendants: true
    }, {
      propertyName: "headerRowDefs",
      predicate: MatHeaderRowDef
    }, {
      propertyName: "rowDefs",
      predicate: MatRowDef
    }, {
      propertyName: "columnDefs",
      predicate: MatColumnDef
    }],
    viewQueries: [{
      propertyName: "table",
      first: true,
      predicate: MatTable,
      descendants: true,
      static: true
    }],
    ngImport: i0,
    template: "<table mat-table [dataSource]=\"dataSource()\" class=\"mat-shadow-2\">\n  <ng-content></ng-content>\n\n  <!-- Position Column -->\n  <ng-container matColumnDef=\"position\">\n    <th mat-header-cell *matHeaderCellDef mat-sort-header> No. </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"weight\">\n    <th mat-header-cell *matHeaderCellDef mat-sort-header> Weight </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n  </ng-container>\n\n  <!-- Color Column -->\n  <ng-container matColumnDef=\"symbol\">\n    <th mat-header-cell *matHeaderCellDef> Symbol </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n  </ng-container>\n</table>\n",
    styles: ["\n    table {\n      width: 100%;\n    }\n  "],
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "ngmodule",
      type: MatSortModule
    }, {
      kind: "component",
      type: i1$4.MatSortHeader,
      selector: "[mat-sort-header]",
      inputs: ["mat-sort-header", "arrowPosition", "start", "disabled", "sortActionDescription", "disableClear"],
      exportAs: ["matSortHeader"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: WrapperTable,
  decorators: [{
    type: Component,
    args: [{
      selector: 'wrapper-table',
      imports: [MatTableModule, MatSortModule],
      template: "<table mat-table [dataSource]=\"dataSource()\" class=\"mat-shadow-2\">\n  <ng-content></ng-content>\n\n  <!-- Position Column -->\n  <ng-container matColumnDef=\"position\">\n    <th mat-header-cell *matHeaderCellDef mat-sort-header> No. </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"weight\">\n    <th mat-header-cell *matHeaderCellDef mat-sort-header> Weight </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n  </ng-container>\n\n  <!-- Color Column -->\n  <ng-container matColumnDef=\"symbol\">\n    <th mat-header-cell *matHeaderCellDef> Symbol </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n  </ng-container>\n</table>\n",
      styles: ["\n    table {\n      width: 100%;\n    }\n  "]
    }]
  }],
  propDecorators: {
    headerRowDefs: [{
      type: ContentChildren,
      args: [MatHeaderRowDef]
    }],
    rowDefs: [{
      type: ContentChildren,
      args: [MatRowDef]
    }],
    columnDefs: [{
      type: ContentChildren,
      args: [MatColumnDef]
    }],
    noDataRow: [{
      type: ContentChild,
      args: [MatNoDataRow]
    }],
    table: [{
      type: ViewChild,
      args: [MatTable, {
        static: true
      }]
    }],
    columns: [{
      type: i0.Input,
      args: [{
        isSignal: true,
        alias: "columns",
        required: true
      }]
    }],
    dataSource: [{
      type: i0.Input,
      args: [{
        isSignal: true,
        alias: "dataSource",
        required: true
      }]
    }]
  }
});

class TableReorderableExample {
  columns = ['position', 'name', 'weight', 'symbol'];
  dataSource = ELEMENT_DATA$a;
  drop(event) {
    moveItemInArray(this.columns, event.previousIndex, event.currentIndex);
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableReorderableExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableReorderableExample,
    isStandalone: true,
    selector: "table-reorderable-example",
    ngImport: i0,
    template: "<table mat-table\n       [dataSource]=\"dataSource\" \n       cdkDropList\n       cdkDropListOrientation=\"horizontal\"\n       (cdkDropListDropped)=\"drop($event)\">\n\n  <ng-container matColumnDef=\"position\">\n    <th mat-header-cell cdkDrag *matHeaderCellDef> No. </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n  </ng-container>\n\n  <ng-container matColumnDef=\"name\">\n    <th mat-header-cell cdkDrag *matHeaderCellDef> Name </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n  </ng-container>\n\n  <ng-container matColumnDef=\"weight\">\n    <th mat-header-cell cdkDrag *matHeaderCellDef> Weight </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n  </ng-container>\n\n  <ng-container matColumnDef=\"symbol\">\n    <th mat-header-cell cdkDrag *matHeaderCellDef> Symbol </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"columns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: columns;\"></tr>\n</table>\n",
    styles: ["table {\n  width: 100%;\n}\n\nth.cdk-drag {\n  cursor: move;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }, {
      kind: "directive",
      type: CdkDropList,
      selector: "[cdkDropList], cdk-drop-list",
      inputs: ["cdkDropListConnectedTo", "cdkDropListData", "cdkDropListOrientation", "id", "cdkDropListLockAxis", "cdkDropListDisabled", "cdkDropListSortingDisabled", "cdkDropListEnterPredicate", "cdkDropListSortPredicate", "cdkDropListAutoScrollDisabled", "cdkDropListAutoScrollStep", "cdkDropListElementContainer", "cdkDropListHasAnchor"],
      outputs: ["cdkDropListDropped", "cdkDropListEntered", "cdkDropListExited", "cdkDropListSorted"],
      exportAs: ["cdkDropList"]
    }, {
      kind: "directive",
      type: CdkDrag,
      selector: "[cdkDrag]",
      inputs: ["cdkDragData", "cdkDragLockAxis", "cdkDragRootElement", "cdkDragBoundary", "cdkDragStartDelay", "cdkDragFreeDragPosition", "cdkDragDisabled", "cdkDragConstrainPosition", "cdkDragPreviewClass", "cdkDragPreviewContainer", "cdkDragScale"],
      outputs: ["cdkDragStarted", "cdkDragReleased", "cdkDragEnded", "cdkDragEntered", "cdkDragExited", "cdkDragDropped", "cdkDragMoved"],
      exportAs: ["cdkDrag"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableReorderableExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-reorderable-example',
      imports: [MatTableModule, CdkDropList, CdkDrag],
      template: "<table mat-table\n       [dataSource]=\"dataSource\" \n       cdkDropList\n       cdkDropListOrientation=\"horizontal\"\n       (cdkDropListDropped)=\"drop($event)\">\n\n  <ng-container matColumnDef=\"position\">\n    <th mat-header-cell cdkDrag *matHeaderCellDef> No. </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n  </ng-container>\n\n  <ng-container matColumnDef=\"name\">\n    <th mat-header-cell cdkDrag *matHeaderCellDef> Name </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n  </ng-container>\n\n  <ng-container matColumnDef=\"weight\">\n    <th mat-header-cell cdkDrag *matHeaderCellDef> Weight </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n  </ng-container>\n\n  <ng-container matColumnDef=\"symbol\">\n    <th mat-header-cell cdkDrag *matHeaderCellDef> Symbol </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"columns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: columns;\"></tr>\n</table>\n",
      styles: ["table {\n  width: 100%;\n}\n\nth.cdk-drag {\n  cursor: move;\n}\n"]
    }]
  }]
});
const ELEMENT_DATA$a = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H'
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He'
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li'
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be'
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B'
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C'
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N'
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O'
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F'
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne'
}];

const ELEMENT_DATA$9 = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H'
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He'
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li'
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be'
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B'
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C'
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N'
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O'
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F'
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne'
}];
class TableRecycleRowsExample {
  displayedColumns = ['position', 'name', 'weight', 'symbol'];
  dataSource = ELEMENT_DATA$9;
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableRecycleRowsExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableRecycleRowsExample,
    isStandalone: true,
    selector: "table-recycle-rows-example",
    ngImport: i0,
    template: "<table class=\"example-table mat-shadow-2\" mat-table recycleRows [dataSource]=\"dataSource\">\n  <!-- Position Column -->\n  <ng-container matColumnDef=\"position\">\n    <th mat-header-cell *matHeaderCellDef> No. </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n  </ng-container>\n\n  <!-- Name Column -->\n  <ng-container matColumnDef=\"name\">\n    <th mat-header-cell *matHeaderCellDef> Name </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"weight\">\n    <th mat-header-cell *matHeaderCellDef> Weight </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n  </ng-container>\n\n  <!-- Symbol Column -->\n  <ng-container matColumnDef=\"symbol\">\n    <th mat-header-cell *matHeaderCellDef> Symbol </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n</table>\n\n",
    styles: [".example-table {\n  width: 100%;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatRecycleRows,
      selector: "mat-table[recycleRows], table[mat-table][recycleRows]"
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableRecycleRowsExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-recycle-rows-example',
      imports: [MatTableModule],
      template: "<table class=\"example-table mat-shadow-2\" mat-table recycleRows [dataSource]=\"dataSource\">\n  <!-- Position Column -->\n  <ng-container matColumnDef=\"position\">\n    <th mat-header-cell *matHeaderCellDef> No. </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n  </ng-container>\n\n  <!-- Name Column -->\n  <ng-container matColumnDef=\"name\">\n    <th mat-header-cell *matHeaderCellDef> Name </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"weight\">\n    <th mat-header-cell *matHeaderCellDef> Weight </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n  </ng-container>\n\n  <!-- Symbol Column -->\n  <ng-container matColumnDef=\"symbol\">\n    <th mat-header-cell *matHeaderCellDef> Symbol </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n</table>\n\n",
      styles: [".example-table {\n  width: 100%;\n}\n"]
    }]
  }]
});

class TableHarnessExample {
  displayedColumns = ['position', 'name', 'weight', 'symbol'];
  dataSource = [{
    position: 1,
    name: 'Hydrogen',
    weight: 1.0079,
    symbol: 'H'
  }, {
    position: 2,
    name: 'Helium',
    weight: 4.0026,
    symbol: 'He'
  }, {
    position: 3,
    name: 'Lithium',
    weight: 6.941,
    symbol: 'Li'
  }, {
    position: 4,
    name: 'Beryllium',
    weight: 9.0122,
    symbol: 'Be'
  }, {
    position: 5,
    name: 'Boron',
    weight: 10.811,
    symbol: 'B'
  }, {
    position: 6,
    name: 'Carbon',
    weight: 12.0107,
    symbol: 'C'
  }, {
    position: 7,
    name: 'Nitrogen',
    weight: 14.0067,
    symbol: 'N'
  }, {
    position: 8,
    name: 'Oxygen',
    weight: 15.9994,
    symbol: 'O'
  }, {
    position: 9,
    name: 'Fluorine',
    weight: 18.9984,
    symbol: 'F'
  }, {
    position: 10,
    name: 'Neon',
    weight: 20.1797,
    symbol: 'Ne'
  }];
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableHarnessExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableHarnessExample,
    isStandalone: true,
    selector: "table-harness-example",
    ngImport: i0,
    template: "<table mat-table [dataSource]=\"dataSource\">\n  <ng-container matColumnDef=\"position\">\n    <th mat-header-cell *matHeaderCellDef>No.</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.position}}</td>\n    <td mat-footer-cell *matFooterCellDef>Number of the element</td>\n  </ng-container>\n\n  <ng-container matColumnDef=\"name\">\n    <th mat-header-cell *matHeaderCellDef>Name</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.name}}</td>\n    <td mat-footer-cell *matFooterCellDef>Name of the element</td>\n  </ng-container>\n\n  <ng-container matColumnDef=\"weight\">\n    <th mat-header-cell *matHeaderCellDef>Weight</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.weight}}</td>\n    <td mat-footer-cell *matFooterCellDef>Weight of the element</td>\n  </ng-container>\n\n  <ng-container matColumnDef=\"symbol\">\n    <th mat-header-cell *matHeaderCellDef>Symbol</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.symbol}}</td>\n    <td mat-footer-cell *matFooterCellDef>Symbol of the element</td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-footer-row *matFooterRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n</table>\n",
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatFooterCellDef,
      selector: "[matFooterCellDef]"
    }, {
      kind: "directive",
      type: i1.MatFooterRowDef,
      selector: "[matFooterRowDef]",
      inputs: ["matFooterRowDef", "matFooterRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "directive",
      type: i1.MatFooterCell,
      selector: "mat-footer-cell, td[mat-footer-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }, {
      kind: "component",
      type: i1.MatFooterRow,
      selector: "mat-footer-row, tr[mat-footer-row]",
      exportAs: ["matFooterRow"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableHarnessExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-harness-example',
      imports: [MatTableModule],
      template: "<table mat-table [dataSource]=\"dataSource\">\n  <ng-container matColumnDef=\"position\">\n    <th mat-header-cell *matHeaderCellDef>No.</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.position}}</td>\n    <td mat-footer-cell *matFooterCellDef>Number of the element</td>\n  </ng-container>\n\n  <ng-container matColumnDef=\"name\">\n    <th mat-header-cell *matHeaderCellDef>Name</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.name}}</td>\n    <td mat-footer-cell *matFooterCellDef>Name of the element</td>\n  </ng-container>\n\n  <ng-container matColumnDef=\"weight\">\n    <th mat-header-cell *matHeaderCellDef>Weight</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.weight}}</td>\n    <td mat-footer-cell *matFooterCellDef>Weight of the element</td>\n  </ng-container>\n\n  <ng-container matColumnDef=\"symbol\">\n    <th mat-header-cell *matHeaderCellDef>Symbol</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.symbol}}</td>\n    <td mat-footer-cell *matFooterCellDef>Symbol of the element</td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-footer-row *matFooterRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n</table>\n"
    }]
  }]
});

const ELEMENT_DATA$8 = [{
  name: 'Hydrogen'
}, {
  name: 'Helium'
}, {
  name: 'Lithium'
}, {
  name: 'Beryllium'
}, {
  name: 'Boron'
}, {
  name: 'Carbon'
}, {
  name: 'Nitrogen'
}, {
  name: 'Oxygen'
}, {
  name: 'Fluorine'
}, {
  name: 'Neon'
}];
class TableWithRipplesExample {
  displayedColumns = ['name'];
  dataSource = ELEMENT_DATA$8;
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableWithRipplesExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableWithRipplesExample,
    isStandalone: true,
    selector: "table-with-ripples-example",
    ngImport: i0,
    template: "<mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2\">\n  <ng-container matColumnDef=\"name\">\n    <mat-header-cell mat-header-cell *matHeaderCellDef> Name </mat-header-cell>\n    <mat-cell mat-cell *matCellDef=\"let element\"> {{element.name}} </mat-cell>\n  </ng-container>\n\n  <mat-header-row *matHeaderRowDef=\"displayedColumns\"></mat-header-row>\n  <mat-row matRipple *matRowDef=\"let row; columns: displayedColumns;\"></mat-row>\n</mat-table>\n",
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }, {
      kind: "ngmodule",
      type: MatRippleModule
    }, {
      kind: "directive",
      type: i5.MatRipple,
      selector: "[mat-ripple], [matRipple]",
      inputs: ["matRippleColor", "matRippleUnbounded", "matRippleCentered", "matRippleRadius", "matRippleAnimation", "matRippleDisabled", "matRippleTrigger"],
      exportAs: ["matRipple"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableWithRipplesExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-with-ripples-example',
      imports: [MatTableModule, MatRippleModule],
      template: "<mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2\">\n  <ng-container matColumnDef=\"name\">\n    <mat-header-cell mat-header-cell *matHeaderCellDef> Name </mat-header-cell>\n    <mat-cell mat-cell *matCellDef=\"let element\"> {{element.name}} </mat-cell>\n  </ng-container>\n\n  <mat-header-row *matHeaderRowDef=\"displayedColumns\"></mat-header-row>\n  <mat-row matRipple *matRowDef=\"let row; columns: displayedColumns;\"></mat-row>\n</mat-table>\n"
    }]
  }]
});

const ELEMENT_DATA$7 = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H'
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He'
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li'
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be'
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B'
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C'
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N'
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O'
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F'
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne'
}];
class TableColumnStylingExample {
  displayedColumns = ['demo-position', 'demo-name', 'demo-weight', 'demo-symbol'];
  dataSource = ELEMENT_DATA$7;
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableColumnStylingExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableColumnStylingExample,
    isStandalone: true,
    selector: "table-column-styling-example",
    ngImport: i0,
    template: "<table mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2 demo-table\">\n  <!-- Position Column -->\n  <ng-container matColumnDef=\"demo-position\">\n    <th mat-header-cell *matHeaderCellDef> No. </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n  </ng-container>\n\n  <!-- Name Column -->\n  <ng-container matColumnDef=\"demo-name\">\n    <th mat-header-cell *matHeaderCellDef> Name </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"demo-weight\">\n    <th mat-header-cell *matHeaderCellDef> Weight </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n  </ng-container>\n\n  <!-- Symbol Column -->\n  <ng-container matColumnDef=\"demo-symbol\">\n    <th mat-header-cell *matHeaderCellDef> Symbol </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n</table>\n\n",
    styles: [".demo-table {\n  width: 100%;\n}\n\n.mat-column-demo-position {\n  width: 32px;\n  border-right: 1px solid currentColor;\n  padding-right: 24px;\n  text-align: center;\n}\n\n.mat-column-demo-name {\n  padding-left: 16px;\n  font-size: 20px;\n}\n\n.mat-column-demo-weight {\n  font-style: italic;\n}\n\n.mat-column-demo-symbol {\n  width: 32px;\n  text-align: center;\n  font-weight: bold;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableColumnStylingExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-column-styling-example',
      imports: [MatTableModule],
      template: "<table mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2 demo-table\">\n  <!-- Position Column -->\n  <ng-container matColumnDef=\"demo-position\">\n    <th mat-header-cell *matHeaderCellDef> No. </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n  </ng-container>\n\n  <!-- Name Column -->\n  <ng-container matColumnDef=\"demo-name\">\n    <th mat-header-cell *matHeaderCellDef> Name </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"demo-weight\">\n    <th mat-header-cell *matHeaderCellDef> Weight </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n  </ng-container>\n\n  <!-- Symbol Column -->\n  <ng-container matColumnDef=\"demo-symbol\">\n    <th mat-header-cell *matHeaderCellDef> Symbol </th>\n    <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n</table>\n\n",
      styles: [".demo-table {\n  width: 100%;\n}\n\n.mat-column-demo-position {\n  width: 32px;\n  border-right: 1px solid currentColor;\n  padding-right: 24px;\n  text-align: center;\n}\n\n.mat-column-demo-name {\n  padding-left: 16px;\n  font-size: 20px;\n}\n\n.mat-column-demo-weight {\n  font-style: italic;\n}\n\n.mat-column-demo-symbol {\n  width: 32px;\n  text-align: center;\n  font-weight: bold;\n}\n"]
    }]
  }]
});

const ELEMENT_DATA$6 = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H'
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He'
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li'
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be'
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B'
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C'
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N'
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O'
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F'
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne'
}];
class TableRowBindingExample {
  displayedColumns = ['position', 'name', 'weight', 'symbol'];
  dataSource = ELEMENT_DATA$6;
  clickedRows = new Set();
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableRowBindingExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "17.0.0",
    version: "22.4.0-next.1",
    type: TableRowBindingExample,
    isStandalone: true,
    selector: "table-row-binding-example",
    ngImport: i0,
    template: "<table mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2 demo-table\">\n  <!-- Position Column -->\n  <ng-container matColumnDef=\"position\">\n    <th mat-header-cell *matHeaderCellDef>No.</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.position}}</td>\n  </ng-container>\n\n  <!-- Name Column -->\n  <ng-container matColumnDef=\"name\">\n    <th mat-header-cell *matHeaderCellDef>Name</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.name}}</td>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"weight\">\n    <th mat-header-cell *matHeaderCellDef>Weight</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.weight}}</td>\n  </ng-container>\n\n  <!-- Symbol Column -->\n  <ng-container matColumnDef=\"symbol\">\n    <th mat-header-cell *matHeaderCellDef>Symbol</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.symbol}}</td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr\n      mat-row\n      (click)=\"clickedRows.add(row)\"\n      [class.demo-row-is-clicked]=\"clickedRows.has(row)\"\n      *matRowDef=\"let row; columns: displayedColumns;\"\n  ></tr>\n</table>\n\n<div>\n  <h3>\n    Click Log\n  </h3>\n</div>\n\n@if (!clickedRows.size) {\n  <div>Clicked rows will be logged here</div>\n}\n\n<ul>\n  @for (clickedRow of clickedRows; track clickedRow) {\n    <li>Clicked on {{clickedRow.name}}</li>\n  }\n</ul>\n",
    styles: [".demo-table {\n  width: 100%;\n}\n\n.mat-mdc-row .mat-mdc-cell {\n  border-bottom: 1px solid transparent;\n  border-top: 1px solid transparent;\n  cursor: pointer;\n}\n\n.mat-mdc-row:hover .mat-mdc-cell {\n  border-color: currentColor;\n}\n\n.demo-row-is-clicked {\n  font-weight: bold;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableRowBindingExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-row-binding-example',
      imports: [MatTableModule],
      template: "<table mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2 demo-table\">\n  <!-- Position Column -->\n  <ng-container matColumnDef=\"position\">\n    <th mat-header-cell *matHeaderCellDef>No.</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.position}}</td>\n  </ng-container>\n\n  <!-- Name Column -->\n  <ng-container matColumnDef=\"name\">\n    <th mat-header-cell *matHeaderCellDef>Name</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.name}}</td>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"weight\">\n    <th mat-header-cell *matHeaderCellDef>Weight</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.weight}}</td>\n  </ng-container>\n\n  <!-- Symbol Column -->\n  <ng-container matColumnDef=\"symbol\">\n    <th mat-header-cell *matHeaderCellDef>Symbol</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.symbol}}</td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr\n      mat-row\n      (click)=\"clickedRows.add(row)\"\n      [class.demo-row-is-clicked]=\"clickedRows.has(row)\"\n      *matRowDef=\"let row; columns: displayedColumns;\"\n  ></tr>\n</table>\n\n<div>\n  <h3>\n    Click Log\n  </h3>\n</div>\n\n@if (!clickedRows.size) {\n  <div>Clicked rows will be logged here</div>\n}\n\n<ul>\n  @for (clickedRow of clickedRows; track clickedRow) {\n    <li>Clicked on {{clickedRow.name}}</li>\n  }\n</ul>\n",
      styles: [".demo-table {\n  width: 100%;\n}\n\n.mat-mdc-row .mat-mdc-cell {\n  border-bottom: 1px solid transparent;\n  border-top: 1px solid transparent;\n  cursor: pointer;\n}\n\n.mat-mdc-row:hover .mat-mdc-cell {\n  border-color: currentColor;\n}\n\n.demo-row-is-clicked {\n  font-weight: bold;\n}\n"]
    }]
  }]
});

const ELEMENT_DATA$5 = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H'
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He'
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li'
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be'
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B'
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C'
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N'
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O'
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F'
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne'
}];
class TableDynamicArrayDataExample {
  displayedColumns = ['position', 'name', 'weight', 'symbol'];
  dataSource = [...ELEMENT_DATA$5];
  table;
  addData() {
    const randomElementIndex = Math.floor(Math.random() * ELEMENT_DATA$5.length);
    this.dataSource.push(ELEMENT_DATA$5[randomElementIndex]);
    this.table.renderRows();
  }
  removeData() {
    this.dataSource.pop();
    this.table.renderRows();
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableDynamicArrayDataExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableDynamicArrayDataExample,
    isStandalone: true,
    selector: "table-dynamic-array-data-example",
    viewQueries: [{
      propertyName: "table",
      first: true,
      predicate: MatTable,
      descendants: true
    }],
    ngImport: i0,
    template: "<div class=\"demo-button-container\">\n  <button matButton=\"elevated\" (click)=\"addData()\" class=\"demo-button\">\n    Add data\n  </button>\n  <button\n      matButton=\"elevated\"\n      [disabled]=\"!dataSource.length\"\n      (click)=\"removeData()\"\n      class=\"demo-button\">\n    Remove data\n  </button>\n</div>\n\n<table mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2 demo-table\">\n  <!-- Position Column -->\n  <ng-container matColumnDef=\"position\">\n    <th mat-header-cell *matHeaderCellDef>No.</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.position}}</td>\n  </ng-container>\n\n  <!-- Name Column -->\n  <ng-container matColumnDef=\"name\">\n    <th mat-header-cell *matHeaderCellDef>Name</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.name}}</td>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"weight\">\n    <th mat-header-cell *matHeaderCellDef>Weight</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.weight}}</td>\n  </ng-container>\n\n  <!-- Symbol Column -->\n  <ng-container matColumnDef=\"symbol\">\n    <th mat-header-cell *matHeaderCellDef>Symbol</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.symbol}}</td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n</table>\n",
    styles: [".demo-table {\n  width: 100%;\n}\n\n.demo-button-container {\n  padding-bottom: 16px;\n}\n\n.demo-button + .demo-button {\n  margin-left: 8px;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatButtonModule
    }, {
      kind: "component",
      type: i1$1.MatButton,
      selector: "    button[matButton], a[matButton], button[mat-button], button[mat-raised-button],    button[mat-flat-button], button[mat-stroked-button], a[mat-button], a[mat-raised-button],    a[mat-flat-button], a[mat-stroked-button]  ",
      inputs: ["matButton"],
      exportAs: ["matButton", "matAnchor"]
    }, {
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableDynamicArrayDataExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-dynamic-array-data-example',
      imports: [MatButtonModule, MatTableModule],
      template: "<div class=\"demo-button-container\">\n  <button matButton=\"elevated\" (click)=\"addData()\" class=\"demo-button\">\n    Add data\n  </button>\n  <button\n      matButton=\"elevated\"\n      [disabled]=\"!dataSource.length\"\n      (click)=\"removeData()\"\n      class=\"demo-button\">\n    Remove data\n  </button>\n</div>\n\n<table mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2 demo-table\">\n  <!-- Position Column -->\n  <ng-container matColumnDef=\"position\">\n    <th mat-header-cell *matHeaderCellDef>No.</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.position}}</td>\n  </ng-container>\n\n  <!-- Name Column -->\n  <ng-container matColumnDef=\"name\">\n    <th mat-header-cell *matHeaderCellDef>Name</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.name}}</td>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"weight\">\n    <th mat-header-cell *matHeaderCellDef>Weight</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.weight}}</td>\n  </ng-container>\n\n  <!-- Symbol Column -->\n  <ng-container matColumnDef=\"symbol\">\n    <th mat-header-cell *matHeaderCellDef>Symbol</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.symbol}}</td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n</table>\n",
      styles: [".demo-table {\n  width: 100%;\n}\n\n.demo-button-container {\n  padding-bottom: 16px;\n}\n\n.demo-button + .demo-button {\n  margin-left: 8px;\n}\n"]
    }]
  }],
  propDecorators: {
    table: [{
      type: ViewChild,
      args: [MatTable]
    }]
  }
});

const ELEMENT_DATA$4 = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H'
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He'
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li'
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be'
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B'
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C'
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N'
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O'
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F'
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne'
}];
class TableDynamicObservableDataExample {
  displayedColumns = ['position', 'name', 'weight', 'symbol'];
  dataToDisplay = [...ELEMENT_DATA$4];
  dataSource = new ExampleDataSource(this.dataToDisplay);
  addData() {
    const randomElementIndex = Math.floor(Math.random() * ELEMENT_DATA$4.length);
    this.dataToDisplay = [...this.dataToDisplay, ELEMENT_DATA$4[randomElementIndex]];
    this.dataSource.setData(this.dataToDisplay);
  }
  removeData() {
    this.dataToDisplay = this.dataToDisplay.slice(0, -1);
    this.dataSource.setData(this.dataToDisplay);
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableDynamicObservableDataExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableDynamicObservableDataExample,
    isStandalone: true,
    selector: "table-dynamic-observable-data-example",
    ngImport: i0,
    template: "<div class=\"demo-button-container\">\n  <button matButton=\"elevated\" (click)=\"addData()\" class=\"demo-button\">\n    Add data\n  </button>\n  <button\n      matButton=\"elevated\"\n      [disabled]=\"!dataToDisplay.length\"\n      (click)=\"removeData()\"\n      class=\"demo-button\">\n    Remove data\n  </button>\n</div>\n\n<table mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2 demo-table\">\n  <!-- Position Column -->\n  <ng-container matColumnDef=\"position\">\n    <th mat-header-cell *matHeaderCellDef>No.</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.position}}</td>\n  </ng-container>\n\n  <!-- Name Column -->\n  <ng-container matColumnDef=\"name\">\n    <th mat-header-cell *matHeaderCellDef>Name</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.name}}</td>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"weight\">\n    <th mat-header-cell *matHeaderCellDef>Weight</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.weight}}</td>\n  </ng-container>\n\n  <!-- Symbol Column -->\n  <ng-container matColumnDef=\"symbol\">\n    <th mat-header-cell *matHeaderCellDef>Symbol</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.symbol}}</td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n</table>\n",
    styles: [".demo-table {\n  width: 100%;\n}\n\n.demo-button-container {\n  padding-bottom: 16px;\n}\n\n.demo-button + .demo-button {\n  margin-left: 8px;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatButtonModule
    }, {
      kind: "component",
      type: i1$1.MatButton,
      selector: "    button[matButton], a[matButton], button[mat-button], button[mat-raised-button],    button[mat-flat-button], button[mat-stroked-button], a[mat-button], a[mat-raised-button],    a[mat-flat-button], a[mat-stroked-button]  ",
      inputs: ["matButton"],
      exportAs: ["matButton", "matAnchor"]
    }, {
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableDynamicObservableDataExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-dynamic-observable-data-example',
      imports: [MatButtonModule, MatTableModule],
      template: "<div class=\"demo-button-container\">\n  <button matButton=\"elevated\" (click)=\"addData()\" class=\"demo-button\">\n    Add data\n  </button>\n  <button\n      matButton=\"elevated\"\n      [disabled]=\"!dataToDisplay.length\"\n      (click)=\"removeData()\"\n      class=\"demo-button\">\n    Remove data\n  </button>\n</div>\n\n<table mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2 demo-table\">\n  <!-- Position Column -->\n  <ng-container matColumnDef=\"position\">\n    <th mat-header-cell *matHeaderCellDef>No.</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.position}}</td>\n  </ng-container>\n\n  <!-- Name Column -->\n  <ng-container matColumnDef=\"name\">\n    <th mat-header-cell *matHeaderCellDef>Name</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.name}}</td>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"weight\">\n    <th mat-header-cell *matHeaderCellDef>Weight</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.weight}}</td>\n  </ng-container>\n\n  <!-- Symbol Column -->\n  <ng-container matColumnDef=\"symbol\">\n    <th mat-header-cell *matHeaderCellDef>Symbol</th>\n    <td mat-cell *matCellDef=\"let element\">{{element.symbol}}</td>\n  </ng-container>\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n</table>\n",
      styles: [".demo-table {\n  width: 100%;\n}\n\n.demo-button-container {\n  padding-bottom: 16px;\n}\n\n.demo-button + .demo-button {\n  margin-left: 8px;\n}\n"]
    }]
  }]
});
class ExampleDataSource extends DataSource {
  _dataStream = new ReplaySubject();
  constructor(initialData) {
    super();
    this.setData(initialData);
  }
  connect() {
    return this._dataStream;
  }
  disconnect() {}
  setData(data) {
    this._dataStream.next(data);
  }
}

const ELEMENT_DATA$3 = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H'
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He'
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li'
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be'
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B'
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C'
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N'
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O'
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F'
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne'
}];
class TableGeneratedColumnsExample {
  columns = [{
    columnDef: 'position',
    header: 'No.',
    cell: element => `${element.position}`
  }, {
    columnDef: 'name',
    header: 'Name',
    cell: element => element.name
  }, {
    columnDef: 'weight',
    header: 'Weight',
    cell: element => `${element.weight}`
  }, {
    columnDef: 'symbol',
    header: 'Symbol',
    cell: element => element.symbol
  }];
  dataSource = ELEMENT_DATA$3;
  displayedColumns = this.columns.map(c => c.columnDef);
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableGeneratedColumnsExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "17.0.0",
    version: "22.4.0-next.1",
    type: TableGeneratedColumnsExample,
    isStandalone: true,
    selector: "table-generated-columns-example",
    ngImport: i0,
    template: "<table mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2 demo-table\">\n  @for (column of columns; track column) {\n    <ng-container [matColumnDef]=\"column.columnDef\">\n      <th mat-header-cell *matHeaderCellDef>\n        {{column.header}}\n      </th>\n      <td mat-cell *matCellDef=\"let row\">\n        {{column.cell(row)}}\n      </td>\n    </ng-container>\n  }\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n</table>\n",
    styles: [".demo-table {\n  width: 100%;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableGeneratedColumnsExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-generated-columns-example',
      imports: [MatTableModule],
      template: "<table mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2 demo-table\">\n  @for (column of columns; track column) {\n    <ng-container [matColumnDef]=\"column.columnDef\">\n      <th mat-header-cell *matHeaderCellDef>\n        {{column.header}}\n      </th>\n      <td mat-cell *matCellDef=\"let row\">\n        {{column.cell(row)}}\n      </td>\n    </ng-container>\n  }\n\n  <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n  <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n</table>\n",
      styles: [".demo-table {\n  width: 100%;\n}\n"]
    }]
  }]
});

const ELEMENT_DATA$2 = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H'
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He'
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li'
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be'
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B'
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C'
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N'
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O'
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F'
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne'
}];
class TableFlexLargeRowExample {
  displayedColumns = ['position', 'name', 'weight', 'symbol'];
  dataSource = ELEMENT_DATA$2;
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableFlexLargeRowExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableFlexLargeRowExample,
    isStandalone: true,
    selector: "table-flex-large-row-example",
    ngImport: i0,
    template: "<mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2\">\n  <!-- Position Column -->\n  <ng-container matColumnDef=\"position\">\n    <mat-header-cell *matHeaderCellDef> No. </mat-header-cell>\n    <mat-cell *matCellDef=\"let element\"> {{element.position}} </mat-cell>\n  </ng-container>\n\n  <!-- Name Column -->\n  <ng-container matColumnDef=\"name\">\n    <mat-header-cell *matHeaderCellDef> Name </mat-header-cell>\n    <mat-cell *matCellDef=\"let element\"> {{element.name}} </mat-cell>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"weight\">\n    <mat-header-cell *matHeaderCellDef> Weight </mat-header-cell>\n    <mat-cell *matCellDef=\"let element\"> {{element.weight}} </mat-cell>\n  </ng-container>\n\n  <!-- Symbol Column -->\n  <ng-container matColumnDef=\"symbol\">\n    <mat-header-cell *matHeaderCellDef> Symbol </mat-header-cell>\n    <mat-cell *matCellDef=\"let element\"> {{element.symbol}} </mat-cell>\n  </ng-container>\n\n  <mat-header-row *matHeaderRowDef=\"displayedColumns\"></mat-header-row>\n  <mat-row *matRowDef=\"let row; columns: displayedColumns;\"></mat-row>\n</mat-table>\n",
    styles: [".mat-mdc-table {\n  width: 100%;\n  max-height: 500px;\n  overflow: auto;\n}\n\n.mat-column-name {\n  height: 100px;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableFlexLargeRowExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-flex-large-row-example',
      imports: [MatTableModule],
      template: "<mat-table [dataSource]=\"dataSource\" class=\"mat-shadow-2\">\n  <!-- Position Column -->\n  <ng-container matColumnDef=\"position\">\n    <mat-header-cell *matHeaderCellDef> No. </mat-header-cell>\n    <mat-cell *matCellDef=\"let element\"> {{element.position}} </mat-cell>\n  </ng-container>\n\n  <!-- Name Column -->\n  <ng-container matColumnDef=\"name\">\n    <mat-header-cell *matHeaderCellDef> Name </mat-header-cell>\n    <mat-cell *matCellDef=\"let element\"> {{element.name}} </mat-cell>\n  </ng-container>\n\n  <!-- Weight Column -->\n  <ng-container matColumnDef=\"weight\">\n    <mat-header-cell *matHeaderCellDef> Weight </mat-header-cell>\n    <mat-cell *matCellDef=\"let element\"> {{element.weight}} </mat-cell>\n  </ng-container>\n\n  <!-- Symbol Column -->\n  <ng-container matColumnDef=\"symbol\">\n    <mat-header-cell *matHeaderCellDef> Symbol </mat-header-cell>\n    <mat-cell *matCellDef=\"let element\"> {{element.symbol}} </mat-cell>\n  </ng-container>\n\n  <mat-header-row *matHeaderRowDef=\"displayedColumns\"></mat-header-row>\n  <mat-row *matRowDef=\"let row; columns: displayedColumns;\"></mat-row>\n</mat-table>\n",
      styles: [".mat-mdc-table {\n  width: 100%;\n  max-height: 500px;\n  overflow: auto;\n}\n\n.mat-column-name {\n  height: 100px;\n}\n"]
    }]
  }]
});

const ELEMENT_DATA$1 = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H'
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He'
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li'
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be'
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B'
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C'
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N'
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O'
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F'
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne'
}];
const EXPANDED_ELEMENT_DATA = [];
for (let x = 0; x < 250; x++) {
  for (const entry of ELEMENT_DATA$1) {
    EXPANDED_ELEMENT_DATA.push({
      ...entry,
      position: entry.position + 10 * x
    });
  }
}
class TableVirtualScrollExample {
  displayedColumns = ['position', 'name', 'weight', 'symbol'];
  dataSource = EXPANDED_ELEMENT_DATA;
  trackBy = (index, el) => el.position;
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableVirtualScrollExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableVirtualScrollExample,
    isStandalone: true,
    selector: "table-virtual-scroll-example",
    ngImport: i0,
    template: "<p>Showing {{dataSource.length}} rows</p>\n\n<!-- Enable virtual scrolling -->\n<cdk-virtual-scroll-viewport class=\"example-container\" [itemSize]=\"52\" [maxBufferPx]=\"1200\" [minBufferPx]=\"400\">\n  <table mat-table [dataSource]=\"dataSource\" [trackBy]=\"trackBy\">\n    <!-- Position Column -->\n    <ng-container matColumnDef=\"position\">\n      <th mat-header-cell *matHeaderCellDef> No. </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n      <th mat-footer-cell *matFooterCellDef> No. </th>\n    </ng-container>\n\n    <!-- Name Column -->\n    <ng-container matColumnDef=\"name\">\n      <th mat-header-cell *matHeaderCellDef> Name </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n      <th mat-footer-cell *matFooterCellDef> Name </th>\n    </ng-container>\n\n    <!-- Weight Column -->\n    <ng-container matColumnDef=\"weight\">\n      <th mat-header-cell *matHeaderCellDef> Weight </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n      <th mat-footer-cell *matFooterCellDef> Weight </th>\n    </ng-container>\n\n    <!-- Symbol Column -->\n    <ng-container matColumnDef=\"symbol\">\n      <th mat-header-cell *matHeaderCellDef> Symbol </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n      <th mat-footer-cell *matFooterCellDef> Symbol </th>\n    </ng-container>\n\n    <tr mat-header-row *matHeaderRowDef=\"displayedColumns; sticky: true\"></tr>\n    <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n  </table>\n</cdk-virtual-scroll-viewport>\n",
    styles: ["/* Make the container scrollable */\n.example-container {\n  height: 600px;\n  overflow: auto;\n}\n\n.example-container table {\n  width: 100%;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatFooterCellDef,
      selector: "[matFooterCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
    }, {
      kind: "ngmodule",
      type: ScrollingModule
    }, {
      kind: "directive",
      type: i1$7.CdkFixedSizeVirtualScroll,
      selector: "cdk-virtual-scroll-viewport[itemSize]",
      inputs: ["itemSize", "minBufferPx", "maxBufferPx"]
    }, {
      kind: "component",
      type: i1$7.CdkVirtualScrollViewport,
      selector: "cdk-virtual-scroll-viewport",
      inputs: ["orientation", "appendOnly"],
      outputs: ["scrolledIndexChange"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableVirtualScrollExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-virtual-scroll-example',
      imports: [MatTableModule, ScrollingModule],
      template: "<p>Showing {{dataSource.length}} rows</p>\n\n<!-- Enable virtual scrolling -->\n<cdk-virtual-scroll-viewport class=\"example-container\" [itemSize]=\"52\" [maxBufferPx]=\"1200\" [minBufferPx]=\"400\">\n  <table mat-table [dataSource]=\"dataSource\" [trackBy]=\"trackBy\">\n    <!-- Position Column -->\n    <ng-container matColumnDef=\"position\">\n      <th mat-header-cell *matHeaderCellDef> No. </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.position}} </td>\n      <th mat-footer-cell *matFooterCellDef> No. </th>\n    </ng-container>\n\n    <!-- Name Column -->\n    <ng-container matColumnDef=\"name\">\n      <th mat-header-cell *matHeaderCellDef> Name </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.name}} </td>\n      <th mat-footer-cell *matFooterCellDef> Name </th>\n    </ng-container>\n\n    <!-- Weight Column -->\n    <ng-container matColumnDef=\"weight\">\n      <th mat-header-cell *matHeaderCellDef> Weight </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.weight}} </td>\n      <th mat-footer-cell *matFooterCellDef> Weight </th>\n    </ng-container>\n\n    <!-- Symbol Column -->\n    <ng-container matColumnDef=\"symbol\">\n      <th mat-header-cell *matHeaderCellDef> Symbol </th>\n      <td mat-cell *matCellDef=\"let element\"> {{element.symbol}} </td>\n      <th mat-footer-cell *matFooterCellDef> Symbol </th>\n    </ng-container>\n\n    <tr mat-header-row *matHeaderRowDef=\"displayedColumns; sticky: true\"></tr>\n    <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\n  </table>\n</cdk-virtual-scroll-viewport>\n",
      styles: ["/* Make the container scrollable */\n.example-container {\n  height: 600px;\n  overflow: auto;\n}\n\n.example-container table {\n  width: 100%;\n}\n"]
    }]
  }]
});

const ELEMENT_DATA = [{
  position: 1,
  name: 'Hydrogen',
  weight: 1.0079,
  symbol: 'H',
  quantity: 100
}, {
  position: 2,
  name: 'Helium',
  weight: 4.0026,
  symbol: 'He',
  quantity: 100
}, {
  position: 3,
  name: 'Lithium',
  weight: 6.941,
  symbol: 'Li',
  quantity: 100
}, {
  position: 4,
  name: 'Beryllium',
  weight: 9.0122,
  symbol: 'Be',
  quantity: 100
}, {
  position: 5,
  name: 'Boron',
  weight: 10.811,
  symbol: 'B',
  quantity: 100
}, {
  position: 6,
  name: 'Carbon',
  weight: 12.0107,
  symbol: 'C',
  quantity: 100
}, {
  position: 7,
  name: 'Nitrogen',
  weight: 14.0067,
  symbol: 'N',
  quantity: 100
}, {
  position: 8,
  name: 'Oxygen',
  weight: 15.9994,
  symbol: 'O',
  quantity: 100
}, {
  position: 9,
  name: 'Fluorine',
  weight: 18.9984,
  symbol: 'F',
  quantity: 100
}, {
  position: 10,
  name: 'Neon',
  weight: 20.1797,
  symbol: 'Ne',
  quantity: 100
}];
class TableDragDropExample {
  table;
  displayedColumns = ['position', 'name', 'weight', 'symbol', 'quantity'];
  dataSource = ELEMENT_DATA;
  drop(event) {
    const previousIndex = this.dataSource.findIndex(d => d === event.item.data);
    moveItemInArray(this.dataSource, previousIndex, event.currentIndex);
    this.table.renderRows();
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: TableDragDropExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "14.0.0",
    version: "22.4.0-next.1",
    type: TableDragDropExample,
    isStandalone: true,
    selector: "table-drag-drop-example",
    viewQueries: [{
      propertyName: "table",
      first: true,
      predicate: ["table"],
      descendants: true,
      static: true
    }],
    ngImport: i0,
    template: "<mat-table #table [dataSource]=\"dataSource\" class=\"mat-shadow-2\" cdkDropList (cdkDropListDropped)=\"drop($event)\"\r\n  cdkDropListData=\"dataSource\">\r\n  <!-- Position Column -->\r\n  <ng-container matColumnDef=\"position\" sticky>\r\n    <mat-header-cell *matHeaderCellDef> No. </mat-header-cell>\r\n    <mat-cell *matCellDef=\"let element\">\r\n      <mat-icon class=\"example-drag-cursor\">reorder</mat-icon>\r\n      <span>{{element.position}}</span>\r\n    </mat-cell>\r\n  </ng-container>\r\n\r\n  <!-- Name Column -->\r\n  <ng-container matColumnDef=\"name\">\r\n    <mat-header-cell *matHeaderCellDef> Name </mat-header-cell>\r\n    <mat-cell *matCellDef=\"let element\"> {{element.name}} </mat-cell>\r\n  </ng-container>\r\n\r\n  <!-- Weight Column -->\r\n  <ng-container matColumnDef=\"weight\">\r\n    <mat-header-cell *matHeaderCellDef> Weight </mat-header-cell>\r\n    <mat-cell *matCellDef=\"let element\"> {{element.weight}} </mat-cell>\r\n  </ng-container>\r\n\r\n  <!-- Symbol Column -->\r\n  <ng-container matColumnDef=\"symbol\">\r\n    <mat-header-cell *matHeaderCellDef> Symbol </mat-header-cell>\r\n    <mat-cell *matCellDef=\"let element\"> {{element.symbol}} </mat-cell>\r\n  </ng-container>\r\n\r\n  <!-- Quantity Column -->\r\n  <ng-container matColumnDef=\"quantity\">\r\n    <mat-header-cell *matHeaderCellDef> Quantity of Element </mat-header-cell>\r\n    <mat-cell *matCellDef=\"let element\">{{element.quantity}}</mat-cell>\r\n  </ng-container>\r\n\r\n  <mat-header-row *matHeaderRowDef=\"displayedColumns\"></mat-header-row>\r\n  <mat-row *matRowDef=\"let row; columns: displayedColumns;\" cdkDrag [cdkDragData]=\"row\"></mat-row>\r\n</mat-table>\r\n",
    styles: ["table {\n  width: 100%;\n  font-family: sans-serif;\n}\n\n.example-drag-cursor {\n  margin-right: 16px;\n  cursor: move;\n}\n\n.cdk-drag-preview {\n  box-sizing: border-box;\n  border-radius: 4px;\n  box-shadow: 0 5px 5px -3px rgba(0, 0, 0, 0.2),\n    0 8px 10px 1px rgba(0, 0, 0, 0.14),\n    0 3px 14px 2px rgba(0, 0, 0, 0.12);\n  background-color: var(--mat-sys-surface);\n}\n\n.cdk-drag-placeholder {\n  opacity: 0;\n}\n\n.cdk-drag-animating {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n\n.cdk-drop-list-dragging .mat-row:not(.cdk-drag-placeholder) {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n"],
    dependencies: [{
      kind: "directive",
      type: CdkDropList,
      selector: "[cdkDropList], cdk-drop-list",
      inputs: ["cdkDropListConnectedTo", "cdkDropListData", "cdkDropListOrientation", "id", "cdkDropListLockAxis", "cdkDropListDisabled", "cdkDropListSortingDisabled", "cdkDropListEnterPredicate", "cdkDropListSortPredicate", "cdkDropListAutoScrollDisabled", "cdkDropListAutoScrollStep", "cdkDropListElementContainer", "cdkDropListHasAnchor"],
      outputs: ["cdkDropListDropped", "cdkDropListEntered", "cdkDropListExited", "cdkDropListSorted"],
      exportAs: ["cdkDropList"]
    }, {
      kind: "directive",
      type: CdkDrag,
      selector: "[cdkDrag]",
      inputs: ["cdkDragData", "cdkDragLockAxis", "cdkDragRootElement", "cdkDragBoundary", "cdkDragStartDelay", "cdkDragFreeDragPosition", "cdkDragDisabled", "cdkDragConstrainPosition", "cdkDragPreviewClass", "cdkDragPreviewContainer", "cdkDragScale"],
      outputs: ["cdkDragStarted", "cdkDragReleased", "cdkDragEnded", "cdkDragEntered", "cdkDragExited", "cdkDragDropped", "cdkDragMoved"],
      exportAs: ["cdkDrag"]
    }, {
      kind: "ngmodule",
      type: MatTableModule
    }, {
      kind: "component",
      type: i1.MatTable,
      selector: "mat-table, table[mat-table]",
      exportAs: ["matTable"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCellDef,
      selector: "[matHeaderCellDef]"
    }, {
      kind: "directive",
      type: i1.MatHeaderRowDef,
      selector: "[matHeaderRowDef]",
      inputs: ["matHeaderRowDef", "matHeaderRowDefSticky"]
    }, {
      kind: "directive",
      type: i1.MatColumnDef,
      selector: "[matColumnDef]",
      inputs: ["matColumnDef"]
    }, {
      kind: "directive",
      type: i1.MatCellDef,
      selector: "[matCellDef]"
    }, {
      kind: "directive",
      type: i1.MatRowDef,
      selector: "[matRowDef]",
      inputs: ["matRowDefColumns", "matRowDefWhen"]
    }, {
      kind: "directive",
      type: i1.MatHeaderCell,
      selector: "mat-header-cell, th[mat-header-cell]"
    }, {
      kind: "directive",
      type: i1.MatCell,
      selector: "mat-cell, td[mat-cell]"
    }, {
      kind: "component",
      type: i1.MatHeaderRow,
      selector: "mat-header-row, tr[mat-header-row]",
      exportAs: ["matHeaderRow"]
    }, {
      kind: "component",
      type: i1.MatRow,
      selector: "mat-row, tr[mat-row]",
      exportAs: ["matRow"]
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
  version: "22.4.0-next.1",
  ngImport: i0,
  type: TableDragDropExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'table-drag-drop-example',
      imports: [CdkDropList, CdkDrag, MatTableModule, MatIconModule],
      template: "<mat-table #table [dataSource]=\"dataSource\" class=\"mat-shadow-2\" cdkDropList (cdkDropListDropped)=\"drop($event)\"\r\n  cdkDropListData=\"dataSource\">\r\n  <!-- Position Column -->\r\n  <ng-container matColumnDef=\"position\" sticky>\r\n    <mat-header-cell *matHeaderCellDef> No. </mat-header-cell>\r\n    <mat-cell *matCellDef=\"let element\">\r\n      <mat-icon class=\"example-drag-cursor\">reorder</mat-icon>\r\n      <span>{{element.position}}</span>\r\n    </mat-cell>\r\n  </ng-container>\r\n\r\n  <!-- Name Column -->\r\n  <ng-container matColumnDef=\"name\">\r\n    <mat-header-cell *matHeaderCellDef> Name </mat-header-cell>\r\n    <mat-cell *matCellDef=\"let element\"> {{element.name}} </mat-cell>\r\n  </ng-container>\r\n\r\n  <!-- Weight Column -->\r\n  <ng-container matColumnDef=\"weight\">\r\n    <mat-header-cell *matHeaderCellDef> Weight </mat-header-cell>\r\n    <mat-cell *matCellDef=\"let element\"> {{element.weight}} </mat-cell>\r\n  </ng-container>\r\n\r\n  <!-- Symbol Column -->\r\n  <ng-container matColumnDef=\"symbol\">\r\n    <mat-header-cell *matHeaderCellDef> Symbol </mat-header-cell>\r\n    <mat-cell *matCellDef=\"let element\"> {{element.symbol}} </mat-cell>\r\n  </ng-container>\r\n\r\n  <!-- Quantity Column -->\r\n  <ng-container matColumnDef=\"quantity\">\r\n    <mat-header-cell *matHeaderCellDef> Quantity of Element </mat-header-cell>\r\n    <mat-cell *matCellDef=\"let element\">{{element.quantity}}</mat-cell>\r\n  </ng-container>\r\n\r\n  <mat-header-row *matHeaderRowDef=\"displayedColumns\"></mat-header-row>\r\n  <mat-row *matRowDef=\"let row; columns: displayedColumns;\" cdkDrag [cdkDragData]=\"row\"></mat-row>\r\n</mat-table>\r\n",
      styles: ["table {\n  width: 100%;\n  font-family: sans-serif;\n}\n\n.example-drag-cursor {\n  margin-right: 16px;\n  cursor: move;\n}\n\n.cdk-drag-preview {\n  box-sizing: border-box;\n  border-radius: 4px;\n  box-shadow: 0 5px 5px -3px rgba(0, 0, 0, 0.2),\n    0 8px 10px 1px rgba(0, 0, 0, 0.14),\n    0 3px 14px 2px rgba(0, 0, 0, 0.12);\n  background-color: var(--mat-sys-surface);\n}\n\n.cdk-drag-placeholder {\n  opacity: 0;\n}\n\n.cdk-drag-animating {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n\n.cdk-drop-list-dragging .mat-row:not(.cdk-drag-placeholder) {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n"]
    }]
  }],
  propDecorators: {
    table: [{
      type: ViewChild,
      args: ['table', {
        static: true
      }]
    }]
  }
});

export { TableBasicExample, TableColumnStylingExample, TableDragDropExample, TableDynamicArrayDataExample, TableDynamicColumnsExample, TableDynamicObservableDataExample, TableExpandableRowsExample, TableFilteringExample, TableFlexBasicExample, TableFlexLargeRowExample, TableFooterRowExample, TableGeneratedColumnsExample, TableHarnessExample, TableHttpExample, TableMultipleHeaderFooterExample, TableMultipleRowTemplateExample, TableOverviewExample, TablePaginationExample, TableRecycleRowsExample, TableReorderableExample, TableRowBindingExample, TableRowContextExample, TableRowspanExample, TableSelectionExample, TableSortingExample, TableStickyColumnsExample, TableStickyComplexExample, TableStickyComplexFlexExample, TableStickyFooterExample, TableStickyHeaderExample, TableTextColumnAdvancedExample, TableTextColumnExample, TableVirtualScrollExample, TableWithRipplesExample, TableWrappedExample, WrapperTable };
//# sourceMappingURL=material-table.mjs.map
