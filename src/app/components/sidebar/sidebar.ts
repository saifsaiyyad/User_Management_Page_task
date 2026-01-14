import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterModule } from '@angular/router';
interface MenuItem {
  icon: string;
  label: string;
  route: string;
}
@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
  standalone: true
})
export class Sidebar {
  @Input() isSidebarOpen = false;
  @Output() closeSidebar = new EventEmitter<void>();

  menuItems: MenuItem[] = [
    { icon: '📊', label: 'Dashboard', route: '/dashboard' },
    { icon: '📈', label: 'Reports & Analytics', route: '/reports' },
    { icon: '👥', label: 'Users', route: '/users' },
    { icon: '🚨', label: 'Emergency', route: '/emergency' },
    { icon: '📝', label: 'Complaints', route: '/complaints' }
  ];

  onSidebarClick(event: Event) {
    if (window.innerWidth <= 768) {
      this.closeSidebar.emit();
    }
  }

}
