import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface ServiceItem {
  title: string;
  shortTitle: string;
  description: string;
  imageClass: string;
  imageSrc?: string;
}

interface ProductItem {
  title: string;
  imageClass: string;
  imageSrc?: string;
}

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly menuOpen = signal(false);
  protected readonly formStatus = signal('');

  protected readonly navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About Us', id: 'about' },
    { label: 'Our Services', id: 'services' },
    { label: 'Industries We Serve', id: 'industries' },
    { label: 'Our Clients', id: 'clients' },
    { label: 'Global Presence', id: 'global-presence' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact Us', id: 'contact' },
  ];

  protected readonly featuredServices = [
    { title: 'Electrical Services', icon: '⚡' },
    { title: 'Instrumentation', icon: '◉' },
    { title: 'Mechanical Services', icon: '⚙' },
    { title: 'Turbine & Boiler', icon: '✣' },
    { title: 'Transformer Solutions', icon: '▤' },
    { title: 'Automation Solutions', icon: '▦' },
    { title: 'Solar Energy', icon: '☼' },
    { title: 'Spare Parts & Exports', icon: '⛭' },
  ];

  protected readonly services: ServiceItem[] = [
    { title: 'Transformer Services', shortTitle: 'TR', description: 'Installation support, maintenance and reliable transformer service solutions.', imageClass: 'transformer', imageSrc: '/power-transformer.jpeg' },
    { title: 'HT & LT Breaker Services', shortTitle: 'CB', description: 'Inspection, servicing and dependable support for HT and LT breaker systems.', imageClass: 'breaker', imageSrc: '/high-voltage-switchgear.jpeg' },
    { title: 'VFD Drive Services', shortTitle: 'VF', description: 'VFD installation, troubleshooting, repair and operational support.', imageClass: 'drive' },
    { title: 'Motor Services & Rewinding', shortTitle: 'MT', description: 'Motor maintenance, repair, rewinding and replacement support.', imageClass: 'motor' },
    { title: 'Electrical Panels & Automation', shortTitle: 'AP', description: 'Panel solutions, control systems and industrial automation support.', imageClass: 'panel' },
    { title: 'Switchyard & Electrical Works', shortTitle: 'SY', description: 'Electrical works and switchyard services for critical industrial facilities.', imageClass: 'switchyard', imageSrc: '/substation-yard-1.jpeg' },
    { title: 'Instrumentation', shortTitle: 'IN', description: 'Instrumentation supply, calibration support and field service assistance.', imageClass: 'instrument' },
    { title: 'Industrial Automation', shortTitle: 'IA', description: 'Automation solutions designed for reliable and efficient plant operation.', imageClass: 'automation' },
    { title: 'Steam Turbine Services', shortTitle: 'ST', description: 'Technical support and service solutions for steam turbine applications.', imageClass: 'turbine' },
    { title: 'Boiler Services', shortTitle: 'BL', description: 'Industrial boiler service support for power, process and utility plants.', imageClass: 'boiler' },
    { title: 'Electrical & Mechanical Works', shortTitle: 'EM', description: 'Integrated electrical and mechanical works for industrial requirements.', imageClass: 'works', imageSrc: '/transformer-installation.jpeg' },
    { title: 'Export Spares', shortTitle: 'EX', description: 'Export supply of mechanical, electrical and instrumentation spares.', imageClass: 'export' },
  ];

  protected readonly strengths = [
    { title: 'Skilled Technical Team', text: 'Experienced professionals with strong industrial engineering knowledge.', icon: '01' },
    { title: 'Quality Products', text: 'Quality products sourced from reputed manufacturers.', icon: '02' },
    { title: 'On-Time Delivery', text: 'Prompt response and dependable delivery commitments.', icon: '03' },
    { title: 'Customer-Focused', text: 'Practical solutions shaped around customer requirements.', icon: '04' },
    { title: 'Competitive Pricing', text: 'Cost-effective solutions without compromising reliability.', icon: '05' },
    { title: 'Safety & Reliability', text: 'A focused approach to safe and reliable operations.', icon: '06' },
  ];

  protected readonly products: ProductItem[] = [
    { title: 'Power Transformers', imageClass: 'transformer', imageSrc: '/power-transformer.jpeg' },
    { title: 'HT & LT Switchgear', imageClass: 'breaker', imageSrc: '/high-voltage-switchgear.jpeg' },
    { title: 'VFD Drives', imageClass: 'drive' },
    { title: 'Motors', imageClass: 'motor' },
    { title: 'Control & Automation Panels', imageClass: 'panel', imageSrc: '/substation-yard-2.jpeg' },
    { title: 'Distribution Transformers', imageClass: 'instrument', imageSrc: '/distribution-transformer.jpeg' },
  ];

  protected readonly industries = ['Power Plants', 'Cement Plants', 'Sugar Plants', 'Industrial Plants', 'Export Customers'];
  protected readonly countries = ['Thailand', 'Kenya', 'Philippines', 'Uganda', 'Vietnam'];

  protected readonly form = {
    name: '',
    company: '',
    phone: '',
    email: '',
    service: '',
    country: '',
    message: '',
  };

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected submitEnquiry(): void {
    if (!this.form.name || !this.form.phone || !this.form.service || !this.form.message) {
      this.formStatus.set('Please complete the required fields.');
      return;
    }

    const subject = encodeURIComponent(`Website enquiry - ${this.form.service}`);
    const body = encodeURIComponent(
      `Name: ${this.form.name}\nCompany: ${this.form.company || '-'}\nPhone: ${this.form.phone}\nEmail: ${this.form.email || '-'}\nCountry: ${this.form.country || '-'}\nService: ${this.form.service}\n\nMessage:\n${this.form.message}`,
    );

    this.formStatus.set('Opening your email application...');
    window.location.href = `mailto:sp.solutions1929@gmail.com?subject=${subject}&body=${body}`;
  }
}
