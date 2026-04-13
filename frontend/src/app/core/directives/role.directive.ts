import {
  Directive,
  Input,
  OnInit,
  TemplateRef,
  ViewContainerRef,
} from '@angular/core';
import { AuthService } from '../../auth/auth.service';
import { take } from 'rxjs';

@Directive({
  selector: '[appAllowedRoles]',
})
export class RoleDirective implements OnInit {
  @Input('appAllowedRoles') appAllowedRoles: string[] = [];

  currentRole: string | undefined = '';

  constructor(
    private authService: AuthService,
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe({
      next: (res) => {
        this.currentRole = res?.role || '';
        console.log(this.currentRole);
        if (this.appAllowedRoles.includes(this.currentRole)) {
          this.viewContainer.createEmbeddedView(this.templateRef);
        } else {
          this.viewContainer.clear();
        }
      },
      error: (err) => {
        console.error(err);
      },
    });
  }
}
