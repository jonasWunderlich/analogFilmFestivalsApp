import {
  HashLocationStrategy,
  LocationStrategy,
  registerLocaleData,
} from '@angular/common';
import {
  HTTP_INTERCEPTORS,
  provideHttpClient,
  withInterceptors,
  withXhr,
} from '@angular/common/http';
import localeDe from '@angular/common/locales/de';
import { InjectionToken, LOCALE_ID, NgModule } from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TitleStrategy } from '@angular/router';
import { PushPipe } from '@ngrx/component';
import { ToastrModule } from 'ngx-toastr';
import { RootStoreModule } from './+state/root-store.module';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AuthInterceptor } from './core/services/auth.interceptor';
import { CustomTitleStrategy } from './core/services/custom-title-strategy.service';
import { tmdbAuthInterceptor } from './core/tmdb/tmdb-auth.interceptor';
import { LayoutComponent } from './layout/layout/layout.component';
import { NavigationComponent } from './layout/navigation/navigation.component';
import { GeoMapComponent } from './shared/ui/geo-map/geo-map.component';
import { LoginFormComponent } from './shared/ui/login-form/login-form.component';
import { SearchComponent } from './shared/ui/search/search.component';
registerLocaleData(localeDe);

export interface AppConfig {
  title: string;
  theme: string;
  enableAdmin: boolean;
  mockMode: boolean;
}

const defaultConfig: AppConfig = {
  title: 'analogkino.net',
  theme: 'dark',
  enableAdmin: true,
  mockMode: true,
};

export const APP_CONFIG = new InjectionToken<AppConfig>('app-config', {
  providedIn: 'root',
  factory: () => defaultConfig,
});

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserAnimationsModule,
    AppRoutingModule,
    RootStoreModule,
    SearchComponent,
    LoginFormComponent,
    NavigationComponent,
    ToastrModule.forRoot({
      timeOut: 10000,
      positionClass: 'toast-bottom-right',
    }),
    // TODO: Move to layout wrapper component
    GeoMapComponent,
    PushPipe,
    LayoutComponent,
  ],
  providers: [
    { provide: APP_CONFIG, useValue: defaultConfig },
    { provide: LOCALE_ID, useValue: 'de-DE' },
    { provide: LocationStrategy, useClass: HashLocationStrategy },
    { provide: TitleStrategy, useClass: CustomTitleStrategy },
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
    provideHttpClient(withXhr(), withInterceptors([tmdbAuthInterceptor])),
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
