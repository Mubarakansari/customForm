import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';

interface FormField {
  id: string;
  name: string;
  type: string;
  section: string;
  isVisible: boolean;
  isMandatory: boolean;
  options?: string[];
}

interface FieldConfig {
  toggleId: string;
  fieldId: string;
  mandatoryId: string;
}

@Component({
  selector: 'app-dcf',
  imports: [CommonModule, FormsModule],
  templateUrl: './dcf.html',
  styleUrl: './dcf.scss'
})
export class Dcf implements OnInit {
  sidebarCollapsed = false;
  showNotification = false;
  notificationTitle = '';
  notificationMessage = '';
  notificationType = 'success';

  showAddFieldModal = false;
  newField: any = {
    name: '',
    type: '',
    section: '',
    mandatory: false,
    options: ''
  };

  // Field configuration mapping
  fieldConfigs: FieldConfig[] = [
    { toggleId: 'toggleCustomerGroup', fieldId: 'customerGroupField', mandatoryId: 'mandatoryCustomerGroup' },
    { toggleId: 'toggleCustomerTitle', fieldId: 'customerTitleField', mandatoryId: 'mandatoryCustomerTitle' },
    { toggleId: 'toggleCustomerName', fieldId: 'customerNameField', mandatoryId: 'mandatoryCustomerName' },
    { toggleId: 'toggleCompanyName', fieldId: 'companyNameField', mandatoryId: 'mandatoryCompanyName' },
    { toggleId: 'toggleChooseStaff', fieldId: 'chooseStaffField', mandatoryId: 'mandatoryChooseStaff' },
    { toggleId: 'toggleSource', fieldId: 'sourceField', mandatoryId: 'mandatorySource' },
    { toggleId: 'toggleOfferType', fieldId: 'offerTypeField', mandatoryId: 'mandatoryOfferType' },
    { toggleId: 'toggleContactNumber', fieldId: 'contactNumberField', mandatoryId: 'mandatoryContactNumber' },
    { toggleId: 'toggleEmail', fieldId: 'emailField', mandatoryId: 'mandatoryEmail' },
    { toggleId: 'toggleWebsite', fieldId: 'websiteField', mandatoryId: 'mandatoryWebsite' },
    { toggleId: 'toggleIndustryType', fieldId: 'industryTypeField', mandatoryId: 'mandatoryIndustryType' },
    { toggleId: 'toggleCustomerReference', fieldId: 'customerReferenceField', mandatoryId: 'mandatoryCustomerReference' },
    { toggleId: 'toggleBranchAccess', fieldId: 'branchAccessField', mandatoryId: 'mandatoryBranchAccess' },
    { toggleId: 'togglePaymentTerms', fieldId: 'paymentTermsField', mandatoryId: 'mandatoryPaymentTerms' },
    { toggleId: 'toggleCountry', fieldId: 'countryField', mandatoryId: 'mandatoryCountry' },
    { toggleId: 'toggleState', fieldId: 'stateField', mandatoryId: 'mandatoryState' },
    { toggleId: 'toggleCity', fieldId: 'cityField', mandatoryId: 'mandatoryCity' },
    { toggleId: 'toggleZipCode', fieldId: 'zipCodeField', mandatoryId: 'mandatoryZipCode' },
    { toggleId: 'toggleAddress', fieldId: 'addressField', mandatoryId: 'mandatoryAddress' },
    { toggleId: 'toggleTaxNumber', fieldId: 'taxNumberField', mandatoryId: 'mandatoryTaxNumber' },
    { toggleId: 'togglePANNumber', fieldId: 'panNumberField', mandatoryId: 'mandatoryPANNumber' },
    { toggleId: 'toggleRegistrationNo', fieldId: 'registrationNoField', mandatoryId: 'mandatoryRegistrationNo' },
    { toggleId: 'toggleStateCode', fieldId: 'stateCodeField', mandatoryId: 'mandatoryStateCode' },
    { toggleId: 'toggleDescription', fieldId: 'descriptionField', mandatoryId: 'mandatoryDescription' },
    { toggleId: 'toggleCustomerGroup2', fieldId: 'customerGroup2Field', mandatoryId: 'mandatoryCustomerGroup2' },
    { toggleId: 'toggleCustomerDoc', fieldId: 'customerDocField', mandatoryId: 'mandatoryCustomerDoc' },
    { toggleId: 'toggleCustomerCheck', fieldId: 'customerCheckField', mandatoryId: 'mandatoryCustomerCheck' }
  ];

  // Dynamic fields array
  dynamicFields: FormField[] = [];

  ngOnInit() {
    // Initialize default mandatory fields
    this.setDefaultMandatoryFields();
  }

  toggleSidebar() {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  onFieldToggle(fieldId: string, isChecked: boolean, fieldName: string) {
    const fieldElement = document.getElementById(fieldId);
    if (fieldElement) {
      fieldElement.style.display = isChecked ? 'block' : 'none';
      this.showNotification_(
        isChecked ? 'Field Shown' : 'Field Hidden',
        `${fieldName} is now ${isChecked ? 'visible' : 'hidden'}`,
        'info'
      );
    }
  }

  onMandatoryToggle(fieldId: string, isChecked: boolean, fieldName: string) {
    const fieldElement = document.getElementById(fieldId);
    if (fieldElement) {
      const label = fieldElement.querySelector('label');
      if (label) {
        if (isChecked) {
          label.classList.add('mandatory-label');
        } else {
          label.classList.remove('mandatory-label');
        }
        this.showNotification_(
          isChecked ? 'Field Made Mandatory' : 'Field Made Optional',
          `${fieldName} is now ${isChecked ? 'mandatory' : 'optional'}`,
          'info'
        );
      }
    }
  }

  showAllFields() {
    console.log(' this.fieldConfigs>>', this.fieldConfigs.length);

    this.fieldConfigs.forEach(config => {
      const toggleElement = document.getElementById(config.toggleId) as HTMLInputElement;
      const fieldElement = document.getElementById(config.fieldId);

      if (toggleElement && fieldElement) {
        toggleElement.checked = true;
        fieldElement.style.display = 'block';
      }
    });

    this.showNotification_('All Fields Shown', 'All form fields are now visible', 'success');
  }

  hideAllFields() {
    this.fieldConfigs.forEach(config => {
      const toggleElement = document.getElementById(config.toggleId) as HTMLInputElement;
      const fieldElement = document.getElementById(config.fieldId);

      if (toggleElement && fieldElement) {
        toggleElement.checked = false;
        fieldElement.style.display = 'none';
      }
    });

    this.showNotification_('All Fields Hidden', 'All form fields are now hidden', 'info');
  }

  setAllMandatory() {
    this.fieldConfigs.forEach(config => {
      const toggleElement = document.getElementById(config.mandatoryId) as HTMLInputElement;
      const fieldElement = document.getElementById(config.fieldId);

      if (toggleElement && fieldElement) {
        toggleElement.checked = true;
        const label = fieldElement.querySelector('label');
        if (label) {
          label.classList.add('mandatory-label');
        }
      }
    });

    this.showNotification_('All Fields Made Mandatory', 'All form fields are now mandatory', 'success');
  }

  clearAllMandatory() {
    this.fieldConfigs.forEach(config => {
      const toggleElement = document.getElementById(config.mandatoryId) as HTMLInputElement;
      const fieldElement = document.getElementById(config.fieldId);

      if (toggleElement && fieldElement) {
        toggleElement.checked = false;
        const label = fieldElement.querySelector('label');
        if (label) {
          label.classList.remove('mandatory-label');
        }
      }
    });

    this.showNotification_('All Fields Made Optional', 'All form fields are now optional', 'info');
  }

  private setDefaultMandatoryFields() {
    // Set default mandatory fields
    const defaultMandatoryFields = ['customerNameField', 'contactNumberField', 'emailField'];

    defaultMandatoryFields.forEach(fieldId => {
      const fieldElement = document.getElementById(fieldId);
      if (fieldElement) {
        const label = fieldElement.querySelector('label');
        if (label) {
          label.classList.add('mandatory-label');
        }
      }
    });
  }

  openAddFieldModal() {
    this.showAddFieldModal = true;
  }

  closeAddFieldModal() {
    this.showAddFieldModal = false;
    this.resetNewField();
  }

  resetNewField() {
    this.newField = {
      name: '',
      type: '',
      section: '',
      mandatory: false,
      options: ''
    };
  }

  onFieldTypeChange() {
    // This method will be used to show/hide options field based on type
  }

  addNewField() {
    if (!this.newField.name || !this.newField.type || !this.newField.section) {
      this.showNotification_('Error', 'Please fill in all required fields', 'error');
      return;
    }

    if (this.newField.type === 'select' && !this.newField.options) {
      this.showNotification_('Error', 'Please provide options for the dropdown field', 'error');
      return;
    }

    const fieldId = 'dynamic_' + Date.now();

    const newFormField: FormField = {
      id: fieldId,
      name: this.newField.name,
      type: this.newField.type,
      section: this.newField.section,
      isVisible: true,
      isMandatory: this.newField.mandatory,
      options: this.newField.type === 'select' ? this.newField.options.split(',').map((opt: string) => opt.trim()) : undefined
    };

    this.dynamicFields.push(newFormField);
    this.closeAddFieldModal();
    this.showNotification_('Field Added', `${this.newField.name} has been added to the form`, 'success');
  }

  removeDynamicField(fieldId: string) {
    const fieldIndex = this.dynamicFields.findIndex(field => field.id === fieldId);
    if (fieldIndex > -1) {
      const fieldName = this.dynamicFields[fieldIndex].name;
      this.dynamicFields.splice(fieldIndex, 1);
      this.showNotification_('Field Removed', `${fieldName} has been removed from the form`, 'info');
    }
  }

  onFileSelected(event: any, fieldId: string) {
    const input = event.target;
    const fileName = input.files[0]?.name || 'Choose file';
    const label = input.nextElementSibling;
    if (label) {
      label.innerHTML = `<i class="bi bi-file-earmark-text"></i> ${fileName}`;
    }
  }

  onSubmit() {
    // Validate mandatory fields
    const missingFields: string[] = [];
    console.log('this.fieldConfigs>>', this.fieldConfigs);

    // Check static mandatory fields
    this.fieldConfigs.forEach(config => {
      const mandatoryToggle = document.getElementById(config.mandatoryId) as HTMLInputElement;
      const fieldElement = document.getElementById(config.fieldId);

      if (mandatoryToggle?.checked && fieldElement && fieldElement.style.display !== 'none') {
        const input = fieldElement.querySelector('input, select, textarea') as HTMLInputElement;
        if (input && !input.value.trim()) {
          const label = fieldElement.querySelector('label');
          missingFields.push(label?.textContent?.replace(' *', '') || 'Unknown field');
        }
      }
    });

    // Check dynamic mandatory fields
    this.dynamicFields.forEach(field => {
      if (field.isMandatory) {
        const input = document.getElementById(field.id) as HTMLInputElement;
        if (input && !input.value.trim()) {
          missingFields.push(field.name);
        }
      }
    });

    if (missingFields.length > 0) {
      this.showNotification_(
        'Validation Error',
        `Please fill in the following mandatory fields: ${missingFields.join(', ')}`,
        'error'
      );
      return;
    }

    this.showNotification_('Form Submitted', 'Customer information has been saved successfully', 'success');
  }

  showNotification_(title: string, message: string, type: string) {
    this.notificationTitle = title;
    this.notificationMessage = message;
    this.notificationType = type;
    this.showNotification = true;

    setTimeout(() => {
      this.showNotification = false;
    }, 3000);
  }

  // Add these methods to filter dynamic fields by section
  getCustomerInfoFields(): FormField[] {
    return this.dynamicFields.filter(f => f.section === 'customerInfoSection');
  }

  getContactInfoFields(): FormField[] {
    return this.dynamicFields.filter(f => f.section === 'contactInfoSection');
  }

  getBusinessInfoFields(): FormField[] {
    return this.dynamicFields.filter(f => f.section === 'businessInfoSection');
  }

  getLocationInfoFields(): FormField[] {
    return this.dynamicFields.filter(f => f.section === 'locationInfoSection');
  }

  getLegalInfoFields(): FormField[] {
    return this.dynamicFields.filter(f => f.section === 'legalInfoSection');
  }

  getAdditionalInfoFields(): FormField[] {
    return this.dynamicFields.filter(f => f.section === 'additionalInfoSection');
  }
}
