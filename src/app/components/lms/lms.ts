import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface LifecycleItem {
  title: string;
  subtitle: string;
  icon: string;
  colorClass: string;
  isSubscribed: boolean;
  productName: string;
}

@Component({
  selector: 'app-lms',
  imports: [CommonModule],
  templateUrl: './lms.html',
  styleUrl: './lms.scss'
})
export class Lms {
notificationMessage: string = '';
  notificationColor: string = '';
  showNotification: boolean = false;

  lifecycleItems: LifecycleItem[] = [
    { title: 'Accounting System', subtitle: 'Assurebooks', icon: 'fa-calculator', colorClass: 'color-1', isSubscribed: false, productName: 'Assurebooks' },
    { title: 'Enterprise Resource Planning', subtitle: 'Vorkflo', icon: 'fa-cubes', colorClass: 'color-2', isSubscribed: false, productName: 'Vorkflo' },
    { title: 'Project Management Lifecycle', subtitle: 'Tasksay', icon: 'fa-tasks', colorClass: 'color-3', isSubscribed: true, productName: 'Tasksay' },
    { title: 'Supply Chain Management', subtitle: 'Sourceplans', icon: 'fa-link', colorClass: 'color-4', isSubscribed: true, productName: 'Sourceplans' },
    { title: 'Manufacturing System', subtitle: 'MFG4', icon: 'fa-industry', colorClass: 'color-5', isSubscribed: false, productName: 'MFG4' },
    { title: 'Materials & Inventory', subtitle: 'Stockpeep', icon: 'fa-box', colorClass: 'color-6', isSubscribed: true, productName: 'Stockpeep' },
    { title: 'Procure to Pay System', subtitle: 'Easeprocure', icon: 'fa-file-invoice', colorClass: 'color-7', isSubscribed: false, productName: 'Easeprocure' },
    { title: 'Revenue Collection', subtitle: 'Order to Cash', icon: 'fa-receipt', colorClass: 'color-8', isSubscribed: true, productName: 'Order to Cash' },
    { title: 'Customer Relations', subtitle: 'Sellfeeds', icon: 'fa-users', colorClass: 'color-9', isSubscribed: false, productName: 'Sellfeeds' },
    { title: 'Performance Management System', subtitle: 'Workplanz', icon: 'fa-chart-line', colorClass: 'color-10', isSubscribed: true, productName: 'Workplanz' },
    { title: 'Insurance', subtitle: 'Insuressence', icon: 'fa-shield-alt', colorClass: 'color-11', isSubscribed: false, productName: 'Insuressence' },
    { title: 'Document Management', subtitle: 'Rackdocs', icon: 'fa-folder-open', colorClass: 'color-12', isSubscribed: true, productName: 'Rackdocs' },
    { title: 'Marketplace', subtitle: 'Industrily', icon: 'fa-store', colorClass: 'color-13', isSubscribed: false, productName: 'Industrily' },
    { title: 'RFQ & Auctions Portal', subtitle: 'Slaterate', icon: 'fa-search', colorClass: 'color-14', isSubscribed: true, productName: 'Slaterate' },
    { title: 'Research & Development', subtitle: 'Labstanza', icon: 'fa-flask', colorClass: 'color-15', isSubscribed: false, productName: 'Labstanza' }
  ];

  handleAction(item: LifecycleItem): void {
    if (item.isSubscribed) {
      this.displayNotification(`Accessing ${item.productName}...`, this.getAccentColor(item.productName));
    } else {
      this.displayNotification(`Subscribe to ${item.productName} to access this feature`, this.getAccentColor(item.productName));
    }
  }

  private getAccentColor(productName: string): string {
    const colors: { [key: string]: string } = {
      'Assurebooks': '#F97316',
      'Vorkflo': '#4ECDC4',
      'Tasksay': '#FF6B6B',
      'Sourceplans': '#F59E0B',
      'MFG4': '#10B981',
      'Stockpeep': '#8B5CF6',
      'Easeprocure': '#06B6D4',
      'Order to Cash': '#EF4444',
      'Sellfeeds': '#A855F7',
      'Workplanz': '#14B8A6',
      'Insuressence': '#FFD166',
      'Rackdocs': '#DC2626',
      'Industrily': '#8B5CF6',
      'Slaterate': '#10B981',
      'Labstanza': '#3B82F6'
    };
    return colors[productName] || '#007aff';
  }

  private displayNotification(message: string, color: string): void {
    this.notificationMessage = message;
    this.notificationColor = color;
    this.showNotification = true;

    setTimeout(() => {
      this.showNotification = false;
    }, 3000);
  }
}
