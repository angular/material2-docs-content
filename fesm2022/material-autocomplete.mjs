import * as i0 from '@angular/core';
import { Component, signal, computed, inject, viewChild } from '@angular/core';
import * as i3 from '@angular/forms';
import { FormControl, FormsModule, ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { startWith, map } from 'rxjs/operators';
import { AsyncPipe } from '@angular/common';
import * as i4 from '@angular/material/autocomplete';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import * as i2 from '@angular/material/input';
import { MatInputModule } from '@angular/material/input';
import * as i1 from '@angular/material/form-field';
import { MatFormFieldModule } from '@angular/material/form-field';
import { form, FormField } from '@angular/forms/signals';
import * as i1$1 from '@angular/material/slide-toggle';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

class AutocompleteAutoActiveFirstOptionExample {
  myControl = new FormControl('');
  options = ['One', 'Two', 'Three'];
  filteredOptions;
  constructor() {
    this.filteredOptions = this.myControl.valueChanges.pipe(startWith(''), map(value => this._filter(value || '')));
  }
  _filter(value) {
    const filterValue = value.toLowerCase();
    return this.options.filter(option => option.toLowerCase().includes(filterValue));
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: AutocompleteAutoActiveFirstOptionExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "17.0.0",
    version: "22.4.0-next.1",
    type: AutocompleteAutoActiveFirstOptionExample,
    isStandalone: true,
    selector: "autocomplete-auto-active-first-option-example",
    ngImport: i0,
    template: "<form class=\"example-form\">\n  <mat-form-field class=\"example-full-width\">\n    <mat-label>Number</mat-label>\n    <input type=\"text\"\n           placeholder=\"Pick one\"\n           aria-label=\"Number\"\n           matInput\n           [formControl]=\"myControl\"\n           [matAutocomplete]=\"auto\">\n    <mat-autocomplete autoActiveFirstOption #auto=\"matAutocomplete\">\n      @for (option of filteredOptions | async; track option) {\n        <mat-option [value]=\"option\">{{option}}</mat-option>\n      }\n    </mat-autocomplete>\n  </mat-form-field>\n</form>\n",
    styles: [".example-form {\n  min-width: 150px;\n  max-width: 500px;\n  width: 100%;\n}\n\n.example-full-width {\n  width: 100%;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: FormsModule
    }, {
      kind: "directive",
      type: i3.ɵNgNoValidate,
      selector: "form:not([ngNoForm]):not([ngNativeValidate])"
    }, {
      kind: "directive",
      type: i3.DefaultValueAccessor,
      selector: "input:not([type=checkbox]):not([ngNoCva])[formControlName],textarea:not([ngNoCva])[formControlName],input:not([type=checkbox]):not([ngNoCva])[formControl],textarea:not([ngNoCva])[formControl],input:not([type=checkbox]):not([ngNoCva])[ngModel],textarea:not([ngNoCva])[ngModel],[ngDefaultControl]"
    }, {
      kind: "directive",
      type: i3.NgControlStatus,
      selector: "[formControlName],[ngModel],[formControl]"
    }, {
      kind: "directive",
      type: i3.NgControlStatusGroup,
      selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]"
    }, {
      kind: "directive",
      type: i3.NgForm,
      selector: "form:not([ngNoForm]):not([formGroup]):not([formArray]),ng-form,[ngForm]",
      inputs: ["ngFormOptions"],
      outputs: ["ngSubmit"],
      exportAs: ["ngForm"]
    }, {
      kind: "ngmodule",
      type: MatFormFieldModule
    }, {
      kind: "component",
      type: i1.MatFormField,
      selector: "mat-form-field",
      inputs: ["hideRequiredMarker", "color", "floatLabel", "appearance", "subscriptSizing", "hintLabel"],
      exportAs: ["matFormField"]
    }, {
      kind: "directive",
      type: i1.MatLabel,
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
      type: MatAutocompleteModule
    }, {
      kind: "component",
      type: i4.MatAutocomplete,
      selector: "mat-autocomplete",
      inputs: ["aria-label", "aria-labelledby", "displayWith", "autoActiveFirstOption", "autoSelectActiveOption", "requireSelection", "panelWidth", "disableRipple", "class", "hideSingleSelectionIndicator"],
      outputs: ["optionSelected", "opened", "closed", "optionActivated"],
      exportAs: ["matAutocomplete"]
    }, {
      kind: "component",
      type: i4.MatOption,
      selector: "mat-option",
      inputs: ["value", "id", "disabled"],
      outputs: ["onSelectionChange"],
      exportAs: ["matOption"]
    }, {
      kind: "directive",
      type: i4.MatAutocompleteTrigger,
      selector: "input[matAutocomplete], textarea[matAutocomplete]",
      inputs: ["matAutocomplete", "matAutocompletePosition", "matAutocompleteConnectedTo", "autocomplete", "matAutocompleteDisabled"],
      exportAs: ["matAutocompleteTrigger"]
    }, {
      kind: "ngmodule",
      type: ReactiveFormsModule
    }, {
      kind: "directive",
      type: i3.FormControlDirective,
      selector: "[formControl]",
      inputs: ["formControl", "disabled", "ngModel"],
      outputs: ["ngModelChange"],
      exportAs: ["ngForm"]
    }, {
      kind: "pipe",
      type: AsyncPipe,
      name: "async"
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: AutocompleteAutoActiveFirstOptionExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'autocomplete-auto-active-first-option-example',
      imports: [FormsModule, MatFormFieldModule, MatInputModule, MatAutocompleteModule, ReactiveFormsModule, AsyncPipe],
      template: "<form class=\"example-form\">\n  <mat-form-field class=\"example-full-width\">\n    <mat-label>Number</mat-label>\n    <input type=\"text\"\n           placeholder=\"Pick one\"\n           aria-label=\"Number\"\n           matInput\n           [formControl]=\"myControl\"\n           [matAutocomplete]=\"auto\">\n    <mat-autocomplete autoActiveFirstOption #auto=\"matAutocomplete\">\n      @for (option of filteredOptions | async; track option) {\n        <mat-option [value]=\"option\">{{option}}</mat-option>\n      }\n    </mat-autocomplete>\n  </mat-form-field>\n</form>\n",
      styles: [".example-form {\n  min-width: 150px;\n  max-width: 500px;\n  width: 100%;\n}\n\n.example-full-width {\n  width: 100%;\n}\n"]
    }]
  }],
  ctorParameters: () => []
});

class AutocompleteAutoActiveFirstOptionSignalFormExample {
  form = form(signal(''));
  filteredOptions = computed(() => {
    const formValue = this.form().value();
    return this._filter(formValue);
  }, ...(ngDevMode ? [{
    debugName: "filteredOptions"
  }] : []));
  _options = ['One', 'Two', 'Three'];
  _filter(value) {
    const filterValue = value.toLowerCase();
    return this._options.filter(option => option.toLowerCase().includes(filterValue));
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: AutocompleteAutoActiveFirstOptionSignalFormExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "17.0.0",
    version: "22.4.0-next.1",
    type: AutocompleteAutoActiveFirstOptionSignalFormExample,
    isStandalone: true,
    selector: "autocomplete-auto-active-first-option-signal-form-example",
    ngImport: i0,
    template: "<form class=\"example-form\">\n  <mat-form-field class=\"example-full-width\">\n    <mat-label>Number</mat-label>\n    <input type=\"text\" \n           placeholder=\"Pick one\" \n           aria-label=\"Number\" \n           matInput \n           [formField]=\"form\"\n           [matAutocomplete]=\"auto\">\n    <mat-autocomplete autoActiveFirstOption #auto=\"matAutocomplete\">\n      @for (option of filteredOptions(); track option) {\n        <mat-option [value]=\"option\">{{option}}</mat-option>\n      }\n    </mat-autocomplete>\n  </mat-form-field>\n</form>",
    styles: [".example-form {\n  min-width: 150px;\n  max-width: 500px;\n  width: 100%;\n}\n\n.example-full-width {\n  width: 100%;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: MatFormFieldModule
    }, {
      kind: "component",
      type: i1.MatFormField,
      selector: "mat-form-field",
      inputs: ["hideRequiredMarker", "color", "floatLabel", "appearance", "subscriptSizing", "hintLabel"],
      exportAs: ["matFormField"]
    }, {
      kind: "directive",
      type: i1.MatLabel,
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
      type: MatAutocompleteModule
    }, {
      kind: "component",
      type: i4.MatAutocomplete,
      selector: "mat-autocomplete",
      inputs: ["aria-label", "aria-labelledby", "displayWith", "autoActiveFirstOption", "autoSelectActiveOption", "requireSelection", "panelWidth", "disableRipple", "class", "hideSingleSelectionIndicator"],
      outputs: ["optionSelected", "opened", "closed", "optionActivated"],
      exportAs: ["matAutocomplete"]
    }, {
      kind: "component",
      type: i4.MatOption,
      selector: "mat-option",
      inputs: ["value", "id", "disabled"],
      outputs: ["onSelectionChange"],
      exportAs: ["matOption"]
    }, {
      kind: "directive",
      type: i4.MatAutocompleteTrigger,
      selector: "input[matAutocomplete], textarea[matAutocomplete]",
      inputs: ["matAutocomplete", "matAutocompletePosition", "matAutocompleteConnectedTo", "autocomplete", "matAutocompleteDisabled"],
      exportAs: ["matAutocompleteTrigger"]
    }, {
      kind: "directive",
      type: FormField,
      selector: "[formField]",
      inputs: ["formField"],
      exportAs: ["formField"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: AutocompleteAutoActiveFirstOptionSignalFormExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'autocomplete-auto-active-first-option-signal-form-example',
      imports: [MatFormFieldModule, MatInputModule, MatAutocompleteModule, FormField],
      template: "<form class=\"example-form\">\n  <mat-form-field class=\"example-full-width\">\n    <mat-label>Number</mat-label>\n    <input type=\"text\" \n           placeholder=\"Pick one\" \n           aria-label=\"Number\" \n           matInput \n           [formField]=\"form\"\n           [matAutocomplete]=\"auto\">\n    <mat-autocomplete autoActiveFirstOption #auto=\"matAutocomplete\">\n      @for (option of filteredOptions(); track option) {\n        <mat-option [value]=\"option\">{{option}}</mat-option>\n      }\n    </mat-autocomplete>\n  </mat-form-field>\n</form>",
      styles: [".example-form {\n  min-width: 150px;\n  max-width: 500px;\n  width: 100%;\n}\n\n.example-full-width {\n  width: 100%;\n}\n"]
    }]
  }]
});

class AutocompleteDisplayExample {
  myControl = new FormControl('');
  options = [{
    name: 'Mary'
  }, {
    name: 'Shelley'
  }, {
    name: 'Igor'
  }];
  filteredOptions;
  constructor() {
    this.filteredOptions = this.myControl.valueChanges.pipe(startWith(''), map(value => {
      const name = typeof value === 'string' ? value : value?.name;
      return name ? this._filter(name) : this.options.slice();
    }));
  }
  displayFn(user) {
    return user && user.name ? user.name : '';
  }
  _filter(name) {
    const filterValue = name.toLowerCase();
    return this.options.filter(option => option.name.toLowerCase().includes(filterValue));
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: AutocompleteDisplayExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "17.0.0",
    version: "22.4.0-next.1",
    type: AutocompleteDisplayExample,
    isStandalone: true,
    selector: "autocomplete-display-example",
    ngImport: i0,
    template: "<form class=\"example-form\">\n  <mat-form-field class=\"example-full-width\">\n    <mat-label>Assignee</mat-label>\n    <input type=\"text\" matInput [formControl]=\"myControl\" [matAutocomplete]=\"auto\">\n    <mat-autocomplete #auto=\"matAutocomplete\" [displayWith]=\"displayFn\">\n      @for (option of filteredOptions | async; track option) {\n        <mat-option [value]=\"option\">{{option.name}}</mat-option>\n      }\n    </mat-autocomplete>\n  </mat-form-field>\n</form>\n",
    styles: [".example-form {\n  min-width: 150px;\n  max-width: 500px;\n  width: 100%;\n}\n\n.example-full-width {\n  width: 100%;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: FormsModule
    }, {
      kind: "directive",
      type: i3.ɵNgNoValidate,
      selector: "form:not([ngNoForm]):not([ngNativeValidate])"
    }, {
      kind: "directive",
      type: i3.DefaultValueAccessor,
      selector: "input:not([type=checkbox]):not([ngNoCva])[formControlName],textarea:not([ngNoCva])[formControlName],input:not([type=checkbox]):not([ngNoCva])[formControl],textarea:not([ngNoCva])[formControl],input:not([type=checkbox]):not([ngNoCva])[ngModel],textarea:not([ngNoCva])[ngModel],[ngDefaultControl]"
    }, {
      kind: "directive",
      type: i3.NgControlStatus,
      selector: "[formControlName],[ngModel],[formControl]"
    }, {
      kind: "directive",
      type: i3.NgControlStatusGroup,
      selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]"
    }, {
      kind: "directive",
      type: i3.NgForm,
      selector: "form:not([ngNoForm]):not([formGroup]):not([formArray]),ng-form,[ngForm]",
      inputs: ["ngFormOptions"],
      outputs: ["ngSubmit"],
      exportAs: ["ngForm"]
    }, {
      kind: "ngmodule",
      type: MatFormFieldModule
    }, {
      kind: "component",
      type: i1.MatFormField,
      selector: "mat-form-field",
      inputs: ["hideRequiredMarker", "color", "floatLabel", "appearance", "subscriptSizing", "hintLabel"],
      exportAs: ["matFormField"]
    }, {
      kind: "directive",
      type: i1.MatLabel,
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
      type: MatAutocompleteModule
    }, {
      kind: "component",
      type: i4.MatAutocomplete,
      selector: "mat-autocomplete",
      inputs: ["aria-label", "aria-labelledby", "displayWith", "autoActiveFirstOption", "autoSelectActiveOption", "requireSelection", "panelWidth", "disableRipple", "class", "hideSingleSelectionIndicator"],
      outputs: ["optionSelected", "opened", "closed", "optionActivated"],
      exportAs: ["matAutocomplete"]
    }, {
      kind: "component",
      type: i4.MatOption,
      selector: "mat-option",
      inputs: ["value", "id", "disabled"],
      outputs: ["onSelectionChange"],
      exportAs: ["matOption"]
    }, {
      kind: "directive",
      type: i4.MatAutocompleteTrigger,
      selector: "input[matAutocomplete], textarea[matAutocomplete]",
      inputs: ["matAutocomplete", "matAutocompletePosition", "matAutocompleteConnectedTo", "autocomplete", "matAutocompleteDisabled"],
      exportAs: ["matAutocompleteTrigger"]
    }, {
      kind: "ngmodule",
      type: ReactiveFormsModule
    }, {
      kind: "directive",
      type: i3.FormControlDirective,
      selector: "[formControl]",
      inputs: ["formControl", "disabled", "ngModel"],
      outputs: ["ngModelChange"],
      exportAs: ["ngForm"]
    }, {
      kind: "pipe",
      type: AsyncPipe,
      name: "async"
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: AutocompleteDisplayExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'autocomplete-display-example',
      imports: [FormsModule, MatFormFieldModule, MatInputModule, MatAutocompleteModule, ReactiveFormsModule, AsyncPipe],
      template: "<form class=\"example-form\">\n  <mat-form-field class=\"example-full-width\">\n    <mat-label>Assignee</mat-label>\n    <input type=\"text\" matInput [formControl]=\"myControl\" [matAutocomplete]=\"auto\">\n    <mat-autocomplete #auto=\"matAutocomplete\" [displayWith]=\"displayFn\">\n      @for (option of filteredOptions | async; track option) {\n        <mat-option [value]=\"option\">{{option.name}}</mat-option>\n      }\n    </mat-autocomplete>\n  </mat-form-field>\n</form>\n",
      styles: [".example-form {\n  min-width: 150px;\n  max-width: 500px;\n  width: 100%;\n}\n\n.example-full-width {\n  width: 100%;\n}\n"]
    }]
  }],
  ctorParameters: () => []
});

class AutocompleteFilterExample {
  myControl = new FormControl('');
  options = ['One', 'Two', 'Three'];
  filteredOptions;
  constructor() {
    this.filteredOptions = this.myControl.valueChanges.pipe(startWith(''), map(value => this._filter(value || '')));
  }
  _filter(value) {
    const filterValue = value.toLowerCase();
    return this.options.filter(option => option.toLowerCase().includes(filterValue));
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: AutocompleteFilterExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "17.0.0",
    version: "22.4.0-next.1",
    type: AutocompleteFilterExample,
    isStandalone: true,
    selector: "autocomplete-filter-example",
    ngImport: i0,
    template: "<form class=\"example-form\">\n  <mat-form-field class=\"example-full-width\">\n    <mat-label>Number</mat-label>\n    <input type=\"text\"\n           placeholder=\"Pick one\"\n           aria-label=\"Number\"\n           matInput\n           [formControl]=\"myControl\"\n           [matAutocomplete]=\"auto\">\n    <mat-autocomplete #auto=\"matAutocomplete\">\n      @for (option of filteredOptions | async; track option) {\n        <mat-option [value]=\"option\">{{option}}</mat-option>\n      }\n    </mat-autocomplete>\n  </mat-form-field>\n</form>\n",
    styles: [".example-form {\n  min-width: 150px;\n  max-width: 500px;\n  width: 100%;\n}\n\n.example-full-width {\n  width: 100%;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: FormsModule
    }, {
      kind: "directive",
      type: i3.ɵNgNoValidate,
      selector: "form:not([ngNoForm]):not([ngNativeValidate])"
    }, {
      kind: "directive",
      type: i3.DefaultValueAccessor,
      selector: "input:not([type=checkbox]):not([ngNoCva])[formControlName],textarea:not([ngNoCva])[formControlName],input:not([type=checkbox]):not([ngNoCva])[formControl],textarea:not([ngNoCva])[formControl],input:not([type=checkbox]):not([ngNoCva])[ngModel],textarea:not([ngNoCva])[ngModel],[ngDefaultControl]"
    }, {
      kind: "directive",
      type: i3.NgControlStatus,
      selector: "[formControlName],[ngModel],[formControl]"
    }, {
      kind: "directive",
      type: i3.NgControlStatusGroup,
      selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]"
    }, {
      kind: "directive",
      type: i3.NgForm,
      selector: "form:not([ngNoForm]):not([formGroup]):not([formArray]),ng-form,[ngForm]",
      inputs: ["ngFormOptions"],
      outputs: ["ngSubmit"],
      exportAs: ["ngForm"]
    }, {
      kind: "ngmodule",
      type: MatFormFieldModule
    }, {
      kind: "component",
      type: i1.MatFormField,
      selector: "mat-form-field",
      inputs: ["hideRequiredMarker", "color", "floatLabel", "appearance", "subscriptSizing", "hintLabel"],
      exportAs: ["matFormField"]
    }, {
      kind: "directive",
      type: i1.MatLabel,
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
      type: MatAutocompleteModule
    }, {
      kind: "component",
      type: i4.MatAutocomplete,
      selector: "mat-autocomplete",
      inputs: ["aria-label", "aria-labelledby", "displayWith", "autoActiveFirstOption", "autoSelectActiveOption", "requireSelection", "panelWidth", "disableRipple", "class", "hideSingleSelectionIndicator"],
      outputs: ["optionSelected", "opened", "closed", "optionActivated"],
      exportAs: ["matAutocomplete"]
    }, {
      kind: "component",
      type: i4.MatOption,
      selector: "mat-option",
      inputs: ["value", "id", "disabled"],
      outputs: ["onSelectionChange"],
      exportAs: ["matOption"]
    }, {
      kind: "directive",
      type: i4.MatAutocompleteTrigger,
      selector: "input[matAutocomplete], textarea[matAutocomplete]",
      inputs: ["matAutocomplete", "matAutocompletePosition", "matAutocompleteConnectedTo", "autocomplete", "matAutocompleteDisabled"],
      exportAs: ["matAutocompleteTrigger"]
    }, {
      kind: "ngmodule",
      type: ReactiveFormsModule
    }, {
      kind: "directive",
      type: i3.FormControlDirective,
      selector: "[formControl]",
      inputs: ["formControl", "disabled", "ngModel"],
      outputs: ["ngModelChange"],
      exportAs: ["ngForm"]
    }, {
      kind: "pipe",
      type: AsyncPipe,
      name: "async"
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: AutocompleteFilterExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'autocomplete-filter-example',
      imports: [FormsModule, MatFormFieldModule, MatInputModule, MatAutocompleteModule, ReactiveFormsModule, AsyncPipe],
      template: "<form class=\"example-form\">\n  <mat-form-field class=\"example-full-width\">\n    <mat-label>Number</mat-label>\n    <input type=\"text\"\n           placeholder=\"Pick one\"\n           aria-label=\"Number\"\n           matInput\n           [formControl]=\"myControl\"\n           [matAutocomplete]=\"auto\">\n    <mat-autocomplete #auto=\"matAutocomplete\">\n      @for (option of filteredOptions | async; track option) {\n        <mat-option [value]=\"option\">{{option}}</mat-option>\n      }\n    </mat-autocomplete>\n  </mat-form-field>\n</form>\n",
      styles: [".example-form {\n  min-width: 150px;\n  max-width: 500px;\n  width: 100%;\n}\n\n.example-full-width {\n  width: 100%;\n}\n"]
    }]
  }],
  ctorParameters: () => []
});

const _filter = (opt, value) => {
  const filterValue = value.toLowerCase();
  return opt.filter(item => item.toLowerCase().includes(filterValue));
};
class AutocompleteOptgroupExample {
  _formBuilder = inject(FormBuilder);
  stateForm = this._formBuilder.group({
    stateGroup: ''
  });
  stateGroups = [{
    letter: 'A',
    names: ['Alabama', 'Alaska', 'Arizona', 'Arkansas']
  }, {
    letter: 'C',
    names: ['California', 'Colorado', 'Connecticut']
  }, {
    letter: 'D',
    names: ['Delaware']
  }, {
    letter: 'F',
    names: ['Florida']
  }, {
    letter: 'G',
    names: ['Georgia']
  }, {
    letter: 'H',
    names: ['Hawaii']
  }, {
    letter: 'I',
    names: ['Idaho', 'Illinois', 'Indiana', 'Iowa']
  }, {
    letter: 'K',
    names: ['Kansas', 'Kentucky']
  }, {
    letter: 'L',
    names: ['Louisiana']
  }, {
    letter: 'M',
    names: ['Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana']
  }, {
    letter: 'N',
    names: ['Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota']
  }, {
    letter: 'O',
    names: ['Ohio', 'Oklahoma', 'Oregon']
  }, {
    letter: 'P',
    names: ['Pennsylvania']
  }, {
    letter: 'R',
    names: ['Rhode Island']
  }, {
    letter: 'S',
    names: ['South Carolina', 'South Dakota']
  }, {
    letter: 'T',
    names: ['Tennessee', 'Texas']
  }, {
    letter: 'U',
    names: ['Utah']
  }, {
    letter: 'V',
    names: ['Vermont', 'Virginia']
  }, {
    letter: 'W',
    names: ['Washington', 'West Virginia', 'Wisconsin', 'Wyoming']
  }];
  stateGroupOptions;
  constructor() {
    this.stateGroupOptions = this.stateForm.get('stateGroup').valueChanges.pipe(startWith(''), map(value => this._filterGroup(value || '')));
  }
  _filterGroup(value) {
    if (value) {
      return this.stateGroups.map(group => ({
        letter: group.letter,
        names: _filter(group.names, value)
      })).filter(group => group.names.length > 0);
    }
    return this.stateGroups;
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: AutocompleteOptgroupExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "17.0.0",
    version: "22.4.0-next.1",
    type: AutocompleteOptgroupExample,
    isStandalone: true,
    selector: "autocomplete-optgroup-example",
    ngImport: i0,
    template: "<form [formGroup]=\"stateForm\">\n  <mat-form-field>\n    <mat-label>States Group</mat-label>\n    <input type=\"text\"\n           matInput\n           formControlName=\"stateGroup\"\n           required\n           [matAutocomplete]=\"autoGroup\">\n<!-- #docregion mat-autocomplete -->\n      <mat-autocomplete #autoGroup=\"matAutocomplete\">\n        @for (group of stateGroupOptions | async; track group.letter) {\n          <mat-optgroup [label]=\"group.letter\">\n            @for (name of group.names; track name) {\n              <mat-option [value]=\"name\">{{name}}</mat-option>\n            }\n          </mat-optgroup>\n        }\n    </mat-autocomplete>\n<!-- #enddocregion mat-autocomplete -->\n  </mat-form-field>\n</form>\n",
    dependencies: [{
      kind: "ngmodule",
      type: FormsModule
    }, {
      kind: "directive",
      type: i3.ɵNgNoValidate,
      selector: "form:not([ngNoForm]):not([ngNativeValidate])"
    }, {
      kind: "directive",
      type: i3.DefaultValueAccessor,
      selector: "input:not([type=checkbox]):not([ngNoCva])[formControlName],textarea:not([ngNoCva])[formControlName],input:not([type=checkbox]):not([ngNoCva])[formControl],textarea:not([ngNoCva])[formControl],input:not([type=checkbox]):not([ngNoCva])[ngModel],textarea:not([ngNoCva])[ngModel],[ngDefaultControl]"
    }, {
      kind: "directive",
      type: i3.NgControlStatus,
      selector: "[formControlName],[ngModel],[formControl]"
    }, {
      kind: "directive",
      type: i3.NgControlStatusGroup,
      selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]"
    }, {
      kind: "directive",
      type: i3.RequiredValidator,
      selector: ":not([type=checkbox])[required][formControlName],:not([type=checkbox])[required][formControl],:not([type=checkbox])[required][ngModel]",
      inputs: ["required"]
    }, {
      kind: "ngmodule",
      type: ReactiveFormsModule
    }, {
      kind: "directive",
      type: i3.FormGroupDirective,
      selector: "[formGroup]",
      inputs: ["formGroup"],
      outputs: ["ngSubmit"],
      exportAs: ["ngForm"]
    }, {
      kind: "directive",
      type: i3.FormControlName,
      selector: "[formControlName]",
      inputs: ["formControlName", "disabled", "ngModel"],
      outputs: ["ngModelChange"]
    }, {
      kind: "ngmodule",
      type: MatFormFieldModule
    }, {
      kind: "component",
      type: i1.MatFormField,
      selector: "mat-form-field",
      inputs: ["hideRequiredMarker", "color", "floatLabel", "appearance", "subscriptSizing", "hintLabel"],
      exportAs: ["matFormField"]
    }, {
      kind: "directive",
      type: i1.MatLabel,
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
      type: MatAutocompleteModule
    }, {
      kind: "component",
      type: i4.MatAutocomplete,
      selector: "mat-autocomplete",
      inputs: ["aria-label", "aria-labelledby", "displayWith", "autoActiveFirstOption", "autoSelectActiveOption", "requireSelection", "panelWidth", "disableRipple", "class", "hideSingleSelectionIndicator"],
      outputs: ["optionSelected", "opened", "closed", "optionActivated"],
      exportAs: ["matAutocomplete"]
    }, {
      kind: "component",
      type: i4.MatOption,
      selector: "mat-option",
      inputs: ["value", "id", "disabled"],
      outputs: ["onSelectionChange"],
      exportAs: ["matOption"]
    }, {
      kind: "component",
      type: i4.MatOptgroup,
      selector: "mat-optgroup",
      inputs: ["label", "disabled"],
      exportAs: ["matOptgroup"]
    }, {
      kind: "directive",
      type: i4.MatAutocompleteTrigger,
      selector: "input[matAutocomplete], textarea[matAutocomplete]",
      inputs: ["matAutocomplete", "matAutocompletePosition", "matAutocompleteConnectedTo", "autocomplete", "matAutocompleteDisabled"],
      exportAs: ["matAutocompleteTrigger"]
    }, {
      kind: "pipe",
      type: AsyncPipe,
      name: "async"
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: AutocompleteOptgroupExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'autocomplete-optgroup-example',
      imports: [FormsModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatAutocompleteModule, AsyncPipe],
      template: "<form [formGroup]=\"stateForm\">\n  <mat-form-field>\n    <mat-label>States Group</mat-label>\n    <input type=\"text\"\n           matInput\n           formControlName=\"stateGroup\"\n           required\n           [matAutocomplete]=\"autoGroup\">\n<!-- #docregion mat-autocomplete -->\n      <mat-autocomplete #autoGroup=\"matAutocomplete\">\n        @for (group of stateGroupOptions | async; track group.letter) {\n          <mat-optgroup [label]=\"group.letter\">\n            @for (name of group.names; track name) {\n              <mat-option [value]=\"name\">{{name}}</mat-option>\n            }\n          </mat-optgroup>\n        }\n    </mat-autocomplete>\n<!-- #enddocregion mat-autocomplete -->\n  </mat-form-field>\n</form>\n"
    }]
  }],
  ctorParameters: () => []
});

class AutocompleteOverviewExample {
  stateCtrl = new FormControl('');
  filteredStates;
  states = [{
    name: 'Arkansas',
    population: '2.978M',
    flag: 'https://upload.wikimedia.org/wikipedia/commons/9/9d/Flag_of_Arkansas.svg'
  }, {
    name: 'California',
    population: '39.14M',
    flag: 'https://upload.wikimedia.org/wikipedia/commons/0/01/Flag_of_California.svg'
  }, {
    name: 'Florida',
    population: '20.27M',
    flag: 'https://upload.wikimedia.org/wikipedia/commons/f/f7/Flag_of_Florida.svg'
  }, {
    name: 'Texas',
    population: '27.47M',
    flag: 'https://upload.wikimedia.org/wikipedia/commons/f/f7/Flag_of_Texas.svg'
  }];
  constructor() {
    this.filteredStates = this.stateCtrl.valueChanges.pipe(startWith(''), map(state => state ? this._filterStates(state) : this.states.slice()));
  }
  _filterStates(value) {
    const filterValue = value.toLowerCase();
    return this.states.filter(state => state.name.toLowerCase().includes(filterValue));
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: AutocompleteOverviewExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "17.0.0",
    version: "22.4.0-next.1",
    type: AutocompleteOverviewExample,
    isStandalone: true,
    selector: "autocomplete-overview-example",
    ngImport: i0,
    template: "<form class=\"example-form\">\n  <mat-form-field class=\"example-full-width\">\n    <mat-label>State</mat-label>\n    <input matInput\n           aria-label=\"State\"\n           [matAutocomplete]=\"auto\"\n           [formControl]=\"stateCtrl\">\n    <mat-autocomplete #auto=\"matAutocomplete\">\n      @for (state of filteredStates | async; track state) {\n        <mat-option [value]=\"state.name\">\n          <img alt=\"\" class=\"example-option-img\" [src]=\"state.flag\" height=\"25\">\n          <span>{{state.name}}</span> |\n          <small>Population: {{state.population}}</small>\n        </mat-option>\n      }\n    </mat-autocomplete>\n  </mat-form-field>\n\n  <br>\n\n  <mat-slide-toggle\n    [checked]=\"stateCtrl.disabled\"\n    (change)=\"stateCtrl.disabled ? stateCtrl.enable() : stateCtrl.disable()\">\n    Disable Input?\n  </mat-slide-toggle>\n</form>\n",
    styles: [".example-form {\n  min-width: 150px;\n  max-width: 500px;\n  width: 100%;\n}\n\n.example-full-width {\n  width: 100%;\n}\n\n.example-option-img {\n  vertical-align: middle;\n  margin-right: 8px;\n}\n\n[dir='rtl'] .example-option-img {\n  margin-right: 0;\n  margin-left: 8px;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: FormsModule
    }, {
      kind: "directive",
      type: i3.ɵNgNoValidate,
      selector: "form:not([ngNoForm]):not([ngNativeValidate])"
    }, {
      kind: "directive",
      type: i3.DefaultValueAccessor,
      selector: "input:not([type=checkbox]):not([ngNoCva])[formControlName],textarea:not([ngNoCva])[formControlName],input:not([type=checkbox]):not([ngNoCva])[formControl],textarea:not([ngNoCva])[formControl],input:not([type=checkbox]):not([ngNoCva])[ngModel],textarea:not([ngNoCva])[ngModel],[ngDefaultControl]"
    }, {
      kind: "directive",
      type: i3.NgControlStatus,
      selector: "[formControlName],[ngModel],[formControl]"
    }, {
      kind: "directive",
      type: i3.NgControlStatusGroup,
      selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]"
    }, {
      kind: "directive",
      type: i3.NgForm,
      selector: "form:not([ngNoForm]):not([formGroup]):not([formArray]),ng-form,[ngForm]",
      inputs: ["ngFormOptions"],
      outputs: ["ngSubmit"],
      exportAs: ["ngForm"]
    }, {
      kind: "ngmodule",
      type: MatFormFieldModule
    }, {
      kind: "component",
      type: i1.MatFormField,
      selector: "mat-form-field",
      inputs: ["hideRequiredMarker", "color", "floatLabel", "appearance", "subscriptSizing", "hintLabel"],
      exportAs: ["matFormField"]
    }, {
      kind: "directive",
      type: i1.MatLabel,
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
      type: MatAutocompleteModule
    }, {
      kind: "component",
      type: i4.MatAutocomplete,
      selector: "mat-autocomplete",
      inputs: ["aria-label", "aria-labelledby", "displayWith", "autoActiveFirstOption", "autoSelectActiveOption", "requireSelection", "panelWidth", "disableRipple", "class", "hideSingleSelectionIndicator"],
      outputs: ["optionSelected", "opened", "closed", "optionActivated"],
      exportAs: ["matAutocomplete"]
    }, {
      kind: "component",
      type: i4.MatOption,
      selector: "mat-option",
      inputs: ["value", "id", "disabled"],
      outputs: ["onSelectionChange"],
      exportAs: ["matOption"]
    }, {
      kind: "directive",
      type: i4.MatAutocompleteTrigger,
      selector: "input[matAutocomplete], textarea[matAutocomplete]",
      inputs: ["matAutocomplete", "matAutocompletePosition", "matAutocompleteConnectedTo", "autocomplete", "matAutocompleteDisabled"],
      exportAs: ["matAutocompleteTrigger"]
    }, {
      kind: "ngmodule",
      type: ReactiveFormsModule
    }, {
      kind: "directive",
      type: i3.FormControlDirective,
      selector: "[formControl]",
      inputs: ["formControl", "disabled", "ngModel"],
      outputs: ["ngModelChange"],
      exportAs: ["ngForm"]
    }, {
      kind: "ngmodule",
      type: MatSlideToggleModule
    }, {
      kind: "component",
      type: i1$1.MatSlideToggle,
      selector: "mat-slide-toggle",
      inputs: ["name", "id", "labelPosition", "aria-label", "aria-labelledby", "aria-describedby", "required", "color", "disabled", "fullWidth", "disableRipple", "tabIndex", "checked", "hideIcon", "disabledInteractive"],
      outputs: ["change", "toggleChange"],
      exportAs: ["matSlideToggle"]
    }, {
      kind: "pipe",
      type: AsyncPipe,
      name: "async"
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: AutocompleteOverviewExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'autocomplete-overview-example',
      imports: [FormsModule, MatFormFieldModule, MatInputModule, MatAutocompleteModule, ReactiveFormsModule, MatSlideToggleModule, AsyncPipe],
      template: "<form class=\"example-form\">\n  <mat-form-field class=\"example-full-width\">\n    <mat-label>State</mat-label>\n    <input matInput\n           aria-label=\"State\"\n           [matAutocomplete]=\"auto\"\n           [formControl]=\"stateCtrl\">\n    <mat-autocomplete #auto=\"matAutocomplete\">\n      @for (state of filteredStates | async; track state) {\n        <mat-option [value]=\"state.name\">\n          <img alt=\"\" class=\"example-option-img\" [src]=\"state.flag\" height=\"25\">\n          <span>{{state.name}}</span> |\n          <small>Population: {{state.population}}</small>\n        </mat-option>\n      }\n    </mat-autocomplete>\n  </mat-form-field>\n\n  <br>\n\n  <mat-slide-toggle\n    [checked]=\"stateCtrl.disabled\"\n    (change)=\"stateCtrl.disabled ? stateCtrl.enable() : stateCtrl.disable()\">\n    Disable Input?\n  </mat-slide-toggle>\n</form>\n",
      styles: [".example-form {\n  min-width: 150px;\n  max-width: 500px;\n  width: 100%;\n}\n\n.example-full-width {\n  width: 100%;\n}\n\n.example-option-img {\n  vertical-align: middle;\n  margin-right: 8px;\n}\n\n[dir='rtl'] .example-option-img {\n  margin-right: 0;\n  margin-left: 8px;\n}\n"]
    }]
  }],
  ctorParameters: () => []
});

class AutocompletePlainInputExample {
  control = new FormControl('');
  streets = ['Champs-Élysées', 'Lombard Street', 'Abbey Road', 'Fifth Avenue'];
  filteredStreets;
  constructor() {
    this.filteredStreets = this.control.valueChanges.pipe(startWith(''), map(value => this._filter(value || '')));
  }
  _filter(value) {
    const filterValue = this._normalizeValue(value);
    return this.streets.filter(street => this._normalizeValue(street).includes(filterValue));
  }
  _normalizeValue(value) {
    return value.toLowerCase().replace(/\s/g, '');
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: AutocompletePlainInputExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "17.0.0",
    version: "22.4.0-next.1",
    type: AutocompletePlainInputExample,
    isStandalone: true,
    selector: "autocomplete-plain-input-example",
    ngImport: i0,
    template: "<form class=\"example-form\">\n  <input type=\"text\"\n         placeholder=\"Search for a street\"\n         [formControl]=\"control\"\n         [matAutocomplete]=\"auto\"\n         class=\"example-input\">\n  <mat-autocomplete #auto=\"matAutocomplete\">\n    @for (street of filteredStreets | async; track street) {\n      <mat-option [value]=\"street\">{{street}}</mat-option>\n    }\n  </mat-autocomplete>\n</form>\n",
    styles: [".example-form {\n  min-width: 150px;\n  max-width: 500px;\n  width: 100%;\n}\n\n.example-full-width {\n  width: 100%;\n}\n\n.example-input {\n  max-width: 100%;\n  width: 300px;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: FormsModule
    }, {
      kind: "directive",
      type: i3.ɵNgNoValidate,
      selector: "form:not([ngNoForm]):not([ngNativeValidate])"
    }, {
      kind: "directive",
      type: i3.DefaultValueAccessor,
      selector: "input:not([type=checkbox]):not([ngNoCva])[formControlName],textarea:not([ngNoCva])[formControlName],input:not([type=checkbox]):not([ngNoCva])[formControl],textarea:not([ngNoCva])[formControl],input:not([type=checkbox]):not([ngNoCva])[ngModel],textarea:not([ngNoCva])[ngModel],[ngDefaultControl]"
    }, {
      kind: "directive",
      type: i3.NgControlStatus,
      selector: "[formControlName],[ngModel],[formControl]"
    }, {
      kind: "directive",
      type: i3.NgControlStatusGroup,
      selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]"
    }, {
      kind: "directive",
      type: i3.NgForm,
      selector: "form:not([ngNoForm]):not([formGroup]):not([formArray]),ng-form,[ngForm]",
      inputs: ["ngFormOptions"],
      outputs: ["ngSubmit"],
      exportAs: ["ngForm"]
    }, {
      kind: "ngmodule",
      type: MatAutocompleteModule
    }, {
      kind: "component",
      type: i4.MatAutocomplete,
      selector: "mat-autocomplete",
      inputs: ["aria-label", "aria-labelledby", "displayWith", "autoActiveFirstOption", "autoSelectActiveOption", "requireSelection", "panelWidth", "disableRipple", "class", "hideSingleSelectionIndicator"],
      outputs: ["optionSelected", "opened", "closed", "optionActivated"],
      exportAs: ["matAutocomplete"]
    }, {
      kind: "component",
      type: i4.MatOption,
      selector: "mat-option",
      inputs: ["value", "id", "disabled"],
      outputs: ["onSelectionChange"],
      exportAs: ["matOption"]
    }, {
      kind: "directive",
      type: i4.MatAutocompleteTrigger,
      selector: "input[matAutocomplete], textarea[matAutocomplete]",
      inputs: ["matAutocomplete", "matAutocompletePosition", "matAutocompleteConnectedTo", "autocomplete", "matAutocompleteDisabled"],
      exportAs: ["matAutocompleteTrigger"]
    }, {
      kind: "ngmodule",
      type: ReactiveFormsModule
    }, {
      kind: "directive",
      type: i3.FormControlDirective,
      selector: "[formControl]",
      inputs: ["formControl", "disabled", "ngModel"],
      outputs: ["ngModelChange"],
      exportAs: ["ngForm"]
    }, {
      kind: "pipe",
      type: AsyncPipe,
      name: "async"
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: AutocompletePlainInputExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'autocomplete-plain-input-example',
      imports: [FormsModule, MatAutocompleteModule, ReactiveFormsModule, AsyncPipe],
      template: "<form class=\"example-form\">\n  <input type=\"text\"\n         placeholder=\"Search for a street\"\n         [formControl]=\"control\"\n         [matAutocomplete]=\"auto\"\n         class=\"example-input\">\n  <mat-autocomplete #auto=\"matAutocomplete\">\n    @for (street of filteredStreets | async; track street) {\n      <mat-option [value]=\"street\">{{street}}</mat-option>\n    }\n  </mat-autocomplete>\n</form>\n",
      styles: [".example-form {\n  min-width: 150px;\n  max-width: 500px;\n  width: 100%;\n}\n\n.example-full-width {\n  width: 100%;\n}\n\n.example-input {\n  max-width: 100%;\n  width: 300px;\n}\n"]
    }]
  }],
  ctorParameters: () => []
});

class AutocompleteSimpleExample {
  myControl = new FormControl('');
  options = ['One', 'Two', 'Three'];
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: AutocompleteSimpleExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "17.0.0",
    version: "22.4.0-next.1",
    type: AutocompleteSimpleExample,
    isStandalone: true,
    selector: "autocomplete-simple-example",
    ngImport: i0,
    template: "<form class=\"example-form\">\n  <mat-form-field class=\"example-full-width\">\n    <mat-label>Number</mat-label>\n<!-- #docregion input -->\n    <input type=\"text\"\n           placeholder=\"Pick one\"\n           aria-label=\"Number\"\n           matInput\n           [formControl]=\"myControl\"\n           [matAutocomplete]=\"auto\">\n<!-- #enddocregion input -->\n<!-- #docregion mat-autocomplete -->\n    <mat-autocomplete #auto=\"matAutocomplete\">\n      @for (option of options; track option) {\n        <mat-option [value]=\"option\">{{option}}</mat-option>\n      }\n    </mat-autocomplete>\n<!-- #enddocregion mat-autocomplete -->\n  </mat-form-field>\n</form>\n",
    styles: [".example-form {\n  min-width: 150px;\n  max-width: 500px;\n  width: 100%;\n}\n\n.example-full-width {\n  width: 100%;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: FormsModule
    }, {
      kind: "directive",
      type: i3.ɵNgNoValidate,
      selector: "form:not([ngNoForm]):not([ngNativeValidate])"
    }, {
      kind: "directive",
      type: i3.DefaultValueAccessor,
      selector: "input:not([type=checkbox]):not([ngNoCva])[formControlName],textarea:not([ngNoCva])[formControlName],input:not([type=checkbox]):not([ngNoCva])[formControl],textarea:not([ngNoCva])[formControl],input:not([type=checkbox]):not([ngNoCva])[ngModel],textarea:not([ngNoCva])[ngModel],[ngDefaultControl]"
    }, {
      kind: "directive",
      type: i3.NgControlStatus,
      selector: "[formControlName],[ngModel],[formControl]"
    }, {
      kind: "directive",
      type: i3.NgControlStatusGroup,
      selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]"
    }, {
      kind: "directive",
      type: i3.NgForm,
      selector: "form:not([ngNoForm]):not([formGroup]):not([formArray]),ng-form,[ngForm]",
      inputs: ["ngFormOptions"],
      outputs: ["ngSubmit"],
      exportAs: ["ngForm"]
    }, {
      kind: "ngmodule",
      type: MatFormFieldModule
    }, {
      kind: "component",
      type: i1.MatFormField,
      selector: "mat-form-field",
      inputs: ["hideRequiredMarker", "color", "floatLabel", "appearance", "subscriptSizing", "hintLabel"],
      exportAs: ["matFormField"]
    }, {
      kind: "directive",
      type: i1.MatLabel,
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
      type: MatAutocompleteModule
    }, {
      kind: "component",
      type: i4.MatAutocomplete,
      selector: "mat-autocomplete",
      inputs: ["aria-label", "aria-labelledby", "displayWith", "autoActiveFirstOption", "autoSelectActiveOption", "requireSelection", "panelWidth", "disableRipple", "class", "hideSingleSelectionIndicator"],
      outputs: ["optionSelected", "opened", "closed", "optionActivated"],
      exportAs: ["matAutocomplete"]
    }, {
      kind: "component",
      type: i4.MatOption,
      selector: "mat-option",
      inputs: ["value", "id", "disabled"],
      outputs: ["onSelectionChange"],
      exportAs: ["matOption"]
    }, {
      kind: "directive",
      type: i4.MatAutocompleteTrigger,
      selector: "input[matAutocomplete], textarea[matAutocomplete]",
      inputs: ["matAutocomplete", "matAutocompletePosition", "matAutocompleteConnectedTo", "autocomplete", "matAutocompleteDisabled"],
      exportAs: ["matAutocompleteTrigger"]
    }, {
      kind: "ngmodule",
      type: ReactiveFormsModule
    }, {
      kind: "directive",
      type: i3.FormControlDirective,
      selector: "[formControl]",
      inputs: ["formControl", "disabled", "ngModel"],
      outputs: ["ngModelChange"],
      exportAs: ["ngForm"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: AutocompleteSimpleExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'autocomplete-simple-example',
      imports: [FormsModule, MatFormFieldModule, MatInputModule, MatAutocompleteModule, ReactiveFormsModule],
      template: "<form class=\"example-form\">\n  <mat-form-field class=\"example-full-width\">\n    <mat-label>Number</mat-label>\n<!-- #docregion input -->\n    <input type=\"text\"\n           placeholder=\"Pick one\"\n           aria-label=\"Number\"\n           matInput\n           [formControl]=\"myControl\"\n           [matAutocomplete]=\"auto\">\n<!-- #enddocregion input -->\n<!-- #docregion mat-autocomplete -->\n    <mat-autocomplete #auto=\"matAutocomplete\">\n      @for (option of options; track option) {\n        <mat-option [value]=\"option\">{{option}}</mat-option>\n      }\n    </mat-autocomplete>\n<!-- #enddocregion mat-autocomplete -->\n  </mat-form-field>\n</form>\n",
      styles: [".example-form {\n  min-width: 150px;\n  max-width: 500px;\n  width: 100%;\n}\n\n.example-full-width {\n  width: 100%;\n}\n"]
    }]
  }]
});

class AutocompleteRequireSelectionExample {
  input = viewChild.required('input', ...(ngDevMode ? [{
    debugName: "input"
  }] : []));
  myControl = new FormControl('');
  options = ['One', 'Two', 'Three', 'Four', 'Five'];
  filteredOptions = signal(this.options.slice(), ...(ngDevMode ? [{
    debugName: "filteredOptions"
  }] : []));
  filter() {
    const filterValue = this.input().nativeElement.value.toLowerCase();
    this.filteredOptions.set(this.options.filter(o => o.toLowerCase().includes(filterValue)));
  }
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: AutocompleteRequireSelectionExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "17.0.0",
    version: "22.4.0-next.1",
    type: AutocompleteRequireSelectionExample,
    isStandalone: true,
    selector: "autocomplete-require-selection-example",
    viewQueries: [{
      propertyName: "input",
      first: true,
      predicate: ["input"],
      descendants: true,
      isSignal: true
    }],
    ngImport: i0,
    template: "Control value: {{myControl.value || 'empty'}}\n\n<form class=\"example-form\">\n  <mat-form-field class=\"example-full-width\">\n    <mat-label>Number</mat-label>\n    <input #input\n           type=\"text\"\n           placeholder=\"Pick one\"\n           matInput\n           [formControl]=\"myControl\"\n           [matAutocomplete]=\"auto\"\n           (input)=\"filter()\"\n           (focus)=\"filter()\">\n    <mat-autocomplete requireSelection #auto=\"matAutocomplete\">\n      @for (option of filteredOptions(); track option) {\n        <mat-option [value]=\"option\">{{option}}</mat-option>\n      }\n    </mat-autocomplete>\n  </mat-form-field>\n</form>\n",
    styles: [".example-form {\n  min-width: 150px;\n  max-width: 500px;\n  width: 100%;\n  margin-top: 16px;\n}\n\n.example-full-width {\n  width: 100%;\n}\n"],
    dependencies: [{
      kind: "ngmodule",
      type: FormsModule
    }, {
      kind: "directive",
      type: i3.ɵNgNoValidate,
      selector: "form:not([ngNoForm]):not([ngNativeValidate])"
    }, {
      kind: "directive",
      type: i3.DefaultValueAccessor,
      selector: "input:not([type=checkbox]):not([ngNoCva])[formControlName],textarea:not([ngNoCva])[formControlName],input:not([type=checkbox]):not([ngNoCva])[formControl],textarea:not([ngNoCva])[formControl],input:not([type=checkbox]):not([ngNoCva])[ngModel],textarea:not([ngNoCva])[ngModel],[ngDefaultControl]"
    }, {
      kind: "directive",
      type: i3.NgControlStatus,
      selector: "[formControlName],[ngModel],[formControl]"
    }, {
      kind: "directive",
      type: i3.NgControlStatusGroup,
      selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]"
    }, {
      kind: "directive",
      type: i3.NgForm,
      selector: "form:not([ngNoForm]):not([formGroup]):not([formArray]),ng-form,[ngForm]",
      inputs: ["ngFormOptions"],
      outputs: ["ngSubmit"],
      exportAs: ["ngForm"]
    }, {
      kind: "ngmodule",
      type: MatFormFieldModule
    }, {
      kind: "component",
      type: i1.MatFormField,
      selector: "mat-form-field",
      inputs: ["hideRequiredMarker", "color", "floatLabel", "appearance", "subscriptSizing", "hintLabel"],
      exportAs: ["matFormField"]
    }, {
      kind: "directive",
      type: i1.MatLabel,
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
      type: MatAutocompleteModule
    }, {
      kind: "component",
      type: i4.MatAutocomplete,
      selector: "mat-autocomplete",
      inputs: ["aria-label", "aria-labelledby", "displayWith", "autoActiveFirstOption", "autoSelectActiveOption", "requireSelection", "panelWidth", "disableRipple", "class", "hideSingleSelectionIndicator"],
      outputs: ["optionSelected", "opened", "closed", "optionActivated"],
      exportAs: ["matAutocomplete"]
    }, {
      kind: "component",
      type: i4.MatOption,
      selector: "mat-option",
      inputs: ["value", "id", "disabled"],
      outputs: ["onSelectionChange"],
      exportAs: ["matOption"]
    }, {
      kind: "directive",
      type: i4.MatAutocompleteTrigger,
      selector: "input[matAutocomplete], textarea[matAutocomplete]",
      inputs: ["matAutocomplete", "matAutocompletePosition", "matAutocompleteConnectedTo", "autocomplete", "matAutocompleteDisabled"],
      exportAs: ["matAutocompleteTrigger"]
    }, {
      kind: "ngmodule",
      type: ReactiveFormsModule
    }, {
      kind: "directive",
      type: i3.FormControlDirective,
      selector: "[formControl]",
      inputs: ["formControl", "disabled", "ngModel"],
      outputs: ["ngModelChange"],
      exportAs: ["ngForm"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: AutocompleteRequireSelectionExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'autocomplete-require-selection-example',
      imports: [FormsModule, MatFormFieldModule, MatInputModule, MatAutocompleteModule, ReactiveFormsModule],
      template: "Control value: {{myControl.value || 'empty'}}\n\n<form class=\"example-form\">\n  <mat-form-field class=\"example-full-width\">\n    <mat-label>Number</mat-label>\n    <input #input\n           type=\"text\"\n           placeholder=\"Pick one\"\n           matInput\n           [formControl]=\"myControl\"\n           [matAutocomplete]=\"auto\"\n           (input)=\"filter()\"\n           (focus)=\"filter()\">\n    <mat-autocomplete requireSelection #auto=\"matAutocomplete\">\n      @for (option of filteredOptions(); track option) {\n        <mat-option [value]=\"option\">{{option}}</mat-option>\n      }\n    </mat-autocomplete>\n  </mat-form-field>\n</form>\n",
      styles: [".example-form {\n  min-width: 150px;\n  max-width: 500px;\n  width: 100%;\n  margin-top: 16px;\n}\n\n.example-full-width {\n  width: 100%;\n}\n"]
    }]
  }],
  propDecorators: {
    input: [{
      type: i0.ViewChild,
      args: ['input', {
        isSignal: true
      }]
    }]
  }
});

class AutocompleteHarnessExample {
  states = [{
    code: 'AL',
    name: 'Alabama'
  }, {
    code: 'CA',
    name: 'California'
  }, {
    code: 'FL',
    name: 'Florida'
  }, {
    code: 'KS',
    name: 'Kansas'
  }, {
    code: 'MA',
    name: 'Massachusetts'
  }, {
    code: 'NY',
    name: 'New York'
  }, {
    code: 'OR',
    name: 'Oregon'
  }, {
    code: 'PA',
    name: 'Pennsylvania'
  }, {
    code: 'TN',
    name: 'Tennessee'
  }, {
    code: 'VA',
    name: 'Virginia'
  }, {
    code: 'WY',
    name: 'Wyoming'
  }];
  static ɵfac = i0.ɵɵngDeclareFactory({
    minVersion: "12.0.0",
    version: "22.4.0-next.1",
    ngImport: i0,
    type: AutocompleteHarnessExample,
    deps: [],
    target: i0.ɵɵFactoryTarget.Component
  });
  static ɵcmp = i0.ɵɵngDeclareComponent({
    minVersion: "17.0.0",
    version: "22.4.0-next.1",
    type: AutocompleteHarnessExample,
    isStandalone: true,
    selector: "autocomplete-harness-example",
    ngImport: i0,
    template: "<mat-autocomplete #autocomplete=\"matAutocomplete\">\n  @for (state of states; track state) {\n    <mat-option [value]=\"state.code\">{{ state.name }}</mat-option>\n  }\n</mat-autocomplete>\n\n<input id=\"plain\" [matAutocomplete]=\"autocomplete\">\n<input id=\"disabled\" disabled [matAutocomplete]=\"autocomplete\">\n",
    dependencies: [{
      kind: "ngmodule",
      type: MatAutocompleteModule
    }, {
      kind: "component",
      type: i4.MatAutocomplete,
      selector: "mat-autocomplete",
      inputs: ["aria-label", "aria-labelledby", "displayWith", "autoActiveFirstOption", "autoSelectActiveOption", "requireSelection", "panelWidth", "disableRipple", "class", "hideSingleSelectionIndicator"],
      outputs: ["optionSelected", "opened", "closed", "optionActivated"],
      exportAs: ["matAutocomplete"]
    }, {
      kind: "component",
      type: i4.MatOption,
      selector: "mat-option",
      inputs: ["value", "id", "disabled"],
      outputs: ["onSelectionChange"],
      exportAs: ["matOption"]
    }, {
      kind: "directive",
      type: i4.MatAutocompleteTrigger,
      selector: "input[matAutocomplete], textarea[matAutocomplete]",
      inputs: ["matAutocomplete", "matAutocompletePosition", "matAutocompleteConnectedTo", "autocomplete", "matAutocompleteDisabled"],
      exportAs: ["matAutocompleteTrigger"]
    }]
  });
}
i0.ɵɵngDeclareClassMetadata({
  minVersion: "12.0.0",
  version: "22.4.0-next.1",
  ngImport: i0,
  type: AutocompleteHarnessExample,
  decorators: [{
    type: Component,
    args: [{
      selector: 'autocomplete-harness-example',
      imports: [MatAutocompleteModule],
      template: "<mat-autocomplete #autocomplete=\"matAutocomplete\">\n  @for (state of states; track state) {\n    <mat-option [value]=\"state.code\">{{ state.name }}</mat-option>\n  }\n</mat-autocomplete>\n\n<input id=\"plain\" [matAutocomplete]=\"autocomplete\">\n<input id=\"disabled\" disabled [matAutocomplete]=\"autocomplete\">\n"
    }]
  }]
});

export { AutocompleteAutoActiveFirstOptionExample, AutocompleteAutoActiveFirstOptionSignalFormExample, AutocompleteDisplayExample, AutocompleteFilterExample, AutocompleteHarnessExample, AutocompleteOptgroupExample, AutocompleteOverviewExample, AutocompletePlainInputExample, AutocompleteRequireSelectionExample, AutocompleteSimpleExample };
//# sourceMappingURL=material-autocomplete.mjs.map
