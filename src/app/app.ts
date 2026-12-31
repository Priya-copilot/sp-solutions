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
    { title: 'Electrical Engineering & EPC', shortTitle: 'EE', description: 'Electrical engineering and EPC support for industrial power systems. Our capabilities cover HT/LT systems, transformers, switchgear, protection systems, relay testing, VFDs, motors, electrical panels and plant electrical infrastructure.', imageClass: 'transformer', imageSrc: '/power-transformer.jpeg' },
    { title: 'Instrumentation & Industrial Automation', shortTitle: 'IA', description: 'Engineering and technical assistance for field instrumentation, PLC, SCADA and DCS systems, industrial control systems, panel solutions, calibration support and automation.', imageClass: 'instrument' },
    { title: 'Mechanical & Power Plant Services', shortTitle: 'MP', description: 'Mechanical and power plant technical services across steam turbines, generators, fuel handling and ash handling systems, including installation, maintenance and technical support.', imageClass: 'motor' },
    { title: 'Solar EPC Solutions', shortTitle: 'SE', description: 'Integrated solar EPC capabilities for ground-mounted solar plants and renewable energy projects, including engineering, procurement, installation and commissioning.', imageClass: 'works' },
    { title: 'Industrial Spares & Equipment Supply', shortTitle: 'IS', description: 'Sourcing and supply of genuine and technically compatible industrial spares for boilers, ESP, turbines, generators, gearboxes, electrical, instrumentation and automation systems, for domestic and international customers.', imageClass: 'export' },
    { title: 'Boiler, ESP, Turbine & Generator Services', shortTitle: 'BT', description: 'Services and technical support for industrial boilers, electrostatic precipitators (ESP), steam turbines and generators. Support for maintenance, retrofits and reliable plant operation.', imageClass: 'boiler' },
    { title: 'Switchyard & Substation EPC', shortTitle: 'SY', description: 'Electrical infrastructure support for 11 kV to 110 kV substations, switchyard works, protection systems, installation, testing and commissioning.', imageClass: 'switchyard', imageSrc: '/substation-yard-1.jpeg' },
    { title: 'Erection, Testing & Commissioning', shortTitle: 'TC', description: 'Skilled support for industrial equipment erection, electrical and mechanical installation, testing and commissioning as part of the project lifecycle.', imageClass: 'works', imageSrc: '/transformer-installation.jpeg' },
    { title: 'Operation & Maintenance (O&M)', shortTitle: 'OM', description: 'Technical maintenance and operational support for industrial electrical, instrumentation, automation and mechanical systems.', imageClass: 'automation' },
    { title: 'Industrial Manpower & Technical Support', shortTitle: 'MS', description: 'Skilled and experienced engineering manpower for industrial projects, planned shutdowns, maintenance, installation and commissioning activities.', imageClass: 'panel' },
    { title: 'Retrofitting, Modernization & Troubleshooting', shortTitle: 'RM', description: 'Technical assistance with plant equipment modernization, retrofitting and troubleshooting, aimed at improving operational efficiency, performance and reliability.', imageClass: 'drive' },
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

  protected readonly industries = ['Power', 'Solar', 'Sugar', 'Cement', 'Steel', 'Refinery', 'Petrochemical', 'Process Industries'];
  protected readonly countries = ['Thailand', 'Kenya', 'Philippines', 'Uganda', 'Vietnam'];

  protected form = {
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

  protected async submitEnquiry(): Promise<void> {
    if (!this.form.name || !this.form.phone || !this.form.service || !this.form.message) {
      this.formStatus.set('Please complete the required fields.');
      return;
    }

    this.formStatus.set('Sending your enquiry...');

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(this.form),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Unable to send your enquiry.');
      }

      this.formStatus.set('Your enquiry was sent successfully.');
      this.form = {
        name: '',
        company: '',
        phone: '',
        email: '',
        service: '',
        country: '',
        message: '',
      };
    } catch (error) {
      this.formStatus.set(error instanceof Error ? error.message : 'Unable to send your enquiry.');
    }
  }
}
