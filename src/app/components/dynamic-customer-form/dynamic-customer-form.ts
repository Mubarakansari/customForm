// dynamic-form.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FieldTypes } from '../enums/fieldTypes';

interface FormField {
  id: string;
  name: string;
  type: string;
  section: string;
  mandatory: boolean;
  visible: boolean;
  options?: string[];
  value?: any;
}

interface Notification {
  title: string;
  message: string;
  type: 'success' | 'info' | 'error';
  show: boolean;
}

@Component({
  selector: 'app-dynamic-customer-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './dynamic-customer-form.html',
  styleUrl: './dynamic-customer-form.scss'
})
export class DynamicCustomerForm {
  fextType = FieldTypes;

  sidebarCollapsed = false;
  // Form configuration
  activeTab: 'visibility' | 'mandatory' = 'visibility';

  // Form fields configuration
  formFields: FormField[] = [
    // Customer Information
    { id: 'customerGroup', name: 'Customer Group', type: 'select', section: 'customerInfoSection', mandatory: false, visible: true },
    { id: 'customerTitle', name: 'Customer Title', type: 'select', section: 'customerInfoSection', mandatory: false, visible: true },
    { id: 'customerName', name: 'Customer Name', type: 'text', section: 'customerInfoSection', mandatory: false, visible: true },
    { id: 'companyName', name: 'Company Name', type: 'text', section: 'customerInfoSection', mandatory: false, visible: true },
    { id: 'chooseStaff', name: 'Choose Staff', type: 'select', section: 'customerInfoSection', mandatory: false, visible: true },
    { id: 'source', name: 'Source', type: 'select', section: 'customerInfoSection', mandatory: false, visible: true },
    { id: 'offerType', name: 'Offer Type', type: 'select', section: 'customerInfoSection', mandatory: false, visible: true },

    // Contact Information
    { id: 'contactNumber', name: 'Contact Number', type: 'tel', section: 'contactInfoSection', mandatory: false, visible: true },
    { id: 'email', name: 'E-mail Address', type: 'email', section: 'contactInfoSection', mandatory: false, visible: true },
    { id: 'website', name: 'Website', type: 'url', section: 'contactInfoSection', mandatory: false, visible: true },

    // Business Information
    { id: 'industryType', name: 'Industry Type', type: 'select', section: 'businessInfoSection', mandatory: false, visible: true },
    { id: 'customerReference', name: 'Customer Reference', type: 'text', section: 'businessInfoSection', mandatory: false, visible: true },
    { id: 'branchAccess', name: 'Branch Access', type: 'select', section: 'businessInfoSection', mandatory: false, visible: true },
    { id: 'paymentTerms', name: 'Payment Terms', type: 'select', section: 'businessInfoSection', mandatory: false, visible: true },

    // Location Information
    { id: 'country', name: 'Country', type: 'select', section: 'locationInfoSection', mandatory: false, visible: true },
    { id: 'state', name: 'State', type: 'text', section: 'locationInfoSection', mandatory: false, visible: true },
    { id: 'city', name: 'City', type: 'text', section: 'locationInfoSection', mandatory: false, visible: true },
    { id: 'zipCode', name: 'Zip Code', type: 'text', section: 'locationInfoSection', mandatory: false, visible: true },
    { id: 'address', name: 'Address', type: 'textarea', section: 'locationInfoSection', mandatory: false, visible: true },

    // Legal & Tax Information
    { id: 'taxNumber', name: 'Tax Number', type: 'text', section: 'legalInfoSection', mandatory: false, visible: true },
    { id: 'panNumber', name: 'PAN Number', type: 'text', section: 'legalInfoSection', mandatory: false, visible: true },
    { id: 'registrationNo', name: 'Registration No.', type: 'text', section: 'legalInfoSection', mandatory: false, visible: true },
    { id: 'stateCode', name: 'State Code', type: 'text', section: 'legalInfoSection', mandatory: false, visible: true },

    // Additional Information
    { id: 'description', name: 'Description', type: 'textarea', section: 'additionalInfoSection', mandatory: false, visible: true },
    { id: 'customerGroup2', name: 'Customer Group (Additional)', type: 'select', section: 'additionalInfoSection', mandatory: false, visible: true },
    { id: 'customerDoc', name: 'Customer Identification Document', type: 'file', section: 'additionalInfoSection', mandatory: false, visible: true },
    { id: 'customerCheck', name: 'Customer Cancelled Check', type: 'file', section: 'additionalInfoSection', mandatory: false, visible: true }
  ];

  // Dynamic fields
  dynamicFields: FormField[] = [];

  // New field form
  newField = {
    name: '',
    type: '',
    section: '',
    mandatory: false,
    options: ''
  };

  // Modal state
  showAddFieldModal = false;

  // Notification state
  notification: Notification = {
    title: '',
    message: '',
    type: 'info',
    show: false
  };

  // Form data
  formData: any = {};

  // Select options
  selectOptions: { [key: string]: string[] } = {
    customerGroup: ['Individual', 'Business', 'Enterprise', 'VIP'],
    customerTitle: ['Mr.', 'Mrs.', 'Ms.', 'Dr.', 'Prof.'],
    chooseStaff: ['John Smith', 'Sarah Johnson', 'Michael Brown', 'Emily Davis'],
    source: ['Website', 'Referral', 'Social Media', 'Email Campaign', 'Other'],
    offerType: ['Standard', 'Premium', 'Custom', 'Trial'],
    industryType: ['Technology', 'Healthcare', 'Finance', 'Retail', 'Manufacturing', 'Education', 'Other'],
    branchAccess: ['Headquarters', 'North Branch', 'South Branch', 'East Branch', 'West Branch', 'All Branches'],
    paymentTerms: ['Net 15', 'Net 30', 'Net 60', 'Net 90', 'Cash on Delivery', 'Advance Payment'],
    country: ['United States', 'United Kingdom', 'Canada', 'Australia', 'India', 'Other'],
    customerGroup2: ['Priority', 'Regular', 'Seasonal', 'One-time']
  };

  ngOnInit() {
    // Initialize form data
    this.formFields.forEach(field => {
      this.formData[field.id] = '';
    });
  }

  // Toggle sidebar
  toggleSidebar() {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  // Set active tab
  setActiveTab(tab: 'visibility' | 'mandatory') {
    this.activeTab = tab;
  }

  // Toggle field visibility
  toggleFieldVisibility(fieldId: string, visible: boolean) {
    const field = this.formFields.find(f => f.id === fieldId);
    if (field) {
      field.visible = visible;
      this.showNotification(
        visible ? 'Field Shown' : 'Field Hidden',
        `${field.name} is now ${visible ? 'visible' : 'hidden'}`,
        'info'
      );
    }
  }

  // Toggle field mandatory
  toggleFieldMandatory(fieldId: string, mandatory: boolean) {
    const field = this.formFields.find(f => f.id === fieldId);
    if (field) {
      field.mandatory = mandatory;
      this.showNotification(
        mandatory ? 'Field Made Mandatory' : 'Field Made Optional',
        `${field.name} is now ${mandatory ? 'mandatory' : 'optional'}`,
        'info'
      );
    }
  }

  // Show all fields
  showAllFields() {
    this.formFields.forEach(field => {
      field.visible = true;
    });
    this.dynamicFields.forEach(field => {
      field.visible = true;
    });
    this.showNotification('All Fields Shown', 'All form fields are now visible', 'success');
  }

  // Hide all fields
  hideAllFields() {
    this.formFields.forEach(field => {
      field.visible = false;
    });
    this.dynamicFields.forEach(field => {
      field.visible = false;
    });
    this.showNotification('All Fields Hidden', 'All form fields are now hidden', 'info');
  }

  // Set all mandatory
  setAllMandatory() {
    this.formFields.forEach(field => {
      field.mandatory = true;
    });
    this.dynamicFields.forEach(field => {
      field.mandatory = true;
    });
    this.showNotification('All Fields Made Mandatory', 'All form fields are now mandatory', 'success');
  }

  // Clear all mandatory
  clearAllMandatory() {
    this.formFields.forEach(field => {
      field.mandatory = false;
    });
    this.dynamicFields.forEach(field => {
      field.mandatory = false;
    });
    this.showNotification('All Fields Made Optional', 'All form fields are now optional', 'info');
  }

  // Open add field modal
  openAddFieldModal() {
    this.showAddFieldModal = true;
    this.newField = {
      name: '',
      type: '',
      section: '',
      mandatory: false,
      options: ''
    };
  }

  // Close add field modal
  closeAddFieldModal() {
    this.showAddFieldModal = false;
  }

  // Add new field
  addNewField() {
    if (!this.newField.name || !this.newField.type || !this.newField.section) {
      this.showNotification('Error', 'Please fill in all required fields', 'error');
      return;
    }

    if (this.newField.type === 'select' && !this.newField.options) {
      this.showNotification('Error', 'Please provide options for the dropdown field', 'error');
      return;
    }


    const fieldId = 'dynamic_' + Date.now();
    const options = this.newField.type === 'select' ?
      this.newField.options.split(',').map(opt => opt.trim()) :
      undefined;

    const newField: FormField = {
      id: fieldId,
      name: this.newField.name,
      type: this.newField.type,
      section: this.newField.section,
      mandatory: this.newField.mandatory,
      visible: true,
      options: options
    };

    this.dynamicFields.push(newField);
    this.formData[fieldId] = '';

    this.closeAddFieldModal();
    this.showNotification('Field Added', `${this.newField.name} has been added to the form`, 'success');
  }

  // Remove dynamic field
  removeDynamicField(fieldId: string) {
    const fieldIndex = this.dynamicFields.findIndex(f => f.id === fieldId);
    if (fieldIndex !== -1) {
      const fieldName = this.dynamicFields[fieldIndex].name;
      this.dynamicFields.splice(fieldIndex, 1);
      delete this.formData[fieldId];
      this.showNotification('Field Removed', `${fieldName} has been removed from the form`, 'info');
    }
  }

  // Update file input label
  updateFileLabel(event: any, fieldId: string) {
    const input = event.target;
    const fileName = input.files[0]?.name || 'Choose file';
    const label = input.nextElementSibling;

    if (label) {
      label.innerHTML = `<i class="bi bi-file-earmark-text"></i> ${fileName}`;
    }
  }

  // Get fields by section
  getFieldsBySection(section: string): FormField[] {
    return [...this.formFields, ...this.dynamicFields].filter(field =>
      field.section === section && field.visible
    );
  }

  // Check if section has visible fields
  hasVisibleFields(section: string): boolean {
    return this.getFieldsBySection(section).length > 0;
  }

  // Form submission
  onSubmit() {
    // Check mandatory fields
    const missingFields: string[] = [];

    [...this.formFields, ...this.dynamicFields].forEach(field => {
      if (field.mandatory && field.visible && !this.formData[field.id]) {
        missingFields.push(field.name);
      }
    });

    if (missingFields.length > 0) {
      this.showNotification(
        'Validation Error',
        `Please fill in the following mandatory fields: ${missingFields.join(', ')}`,
        'error'
      );
      return;
    }

    // Form is valid, process submission
    console.log('Form submitted:', this.formData);
    this.showNotification('Form Submitted', 'Customer information has been saved successfully', 'success');
  }

  // Show notification
  showNotification(title: string, message: string, type: 'success' | 'info' | 'error') {
    this.notification = {
      title,
      message,
      type,
      show: true
    };

    // Auto hide after 3 seconds
    setTimeout(() => {
      this.notification.show = false;
    }, 3000);
  }

  // Check if field type should show options
  shouldShowOptions(): boolean {
    return this.newField.type === 'select';
  }
}
