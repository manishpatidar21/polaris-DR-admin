import { Component, CUSTOM_ELEMENTS_SCHEMA, Inject } from '@angular/core';
import { Router } from '@angular/router';
import { ControlBarComponent } from '@components/control-bar';
import { HelpDialogComponent } from '@components/help-dialog/help-dialog.component';
import { UserTableComponent } from '@components/user-table';
import {
  AccessControlDirective,
  AccessControlLevel,
  Environment,
  ENVIRONMENT_CONFIG,
  UserAccountService,
} from '@dealer-portal/polaris-core';
import { PolarisButton, PolarisDialogService, PolarisHeading, PolarisHref, PolarisIcon } from '@dealer-portal/polaris-ui';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { UserAdministrationService } from '@services';

@Component({
    selector: 'ua-user-administration',
  imports: [
    UserTableComponent,
    PolarisButton,
    PolarisHeading,
    PolarisHref,
    PolarisIcon,
    TranslatePipe,
    AccessControlDirective,
    ControlBarComponent,
  ],
    templateUrl: './user-administration.component.html',
    styleUrl: './user-administration.component.scss',
    schemas: [
        CUSTOM_ELEMENTS_SCHEMA,
    ]
})
export class UserAdministrationComponent {
  public title: string = this._translate.instant('title.user-admin');
  public readonly accessControlLevel: typeof AccessControlLevel = AccessControlLevel;

  // Training Resources
  public videoUrl: string = '';
  public articleUrl: string = '';

  constructor(
    @Inject(ENVIRONMENT_CONFIG) private readonly _environment: Environment,
    private _router: Router,
    private _dialogService: PolarisDialogService,
    private _translate: TranslateService,
    private _userAccountService: UserAccountService,
    private _userAdministrationService: UserAdministrationService,
  ) {
    this._userAdministrationService.setUserInfo(this._userAccountService.userAccount, true);
    this.videoUrl = this._environment.endpoints['trainingUrl'].baseUrl ?? '';
    this.articleUrl = this._environment.endpoints['trainingUrl'].baseUrl ?? '';
  }

  public navigateApplication(route: string): void {
    this._router.navigate([route]);
  }

  public navigateToResource(url: string): void {
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  public openHelpDialog(): void {
    this._dialogService.open(HelpDialogComponent)
  }
}
