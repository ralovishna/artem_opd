import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { OAuthService, OAuthEvent } from 'angular-oauth2-oidc';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { authConfig } from './auth-config';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule, CommonModule],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div class="container">
        <a class="navbar-brand fw-bold" href="#"><i class="bi bi-hospital"></i> OPD Portal</a>
        
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item">
              <a class="nav-link" routerLink="/patients" routerLinkActive="active">Patients</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/appointments" routerLinkActive="active">Appointments</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/consultations" routerLinkActive="active">Consultations</a>
            </li>
          </ul>

          <div class="d-flex">
            <button class="btn btn-outline-light px-4 rounded-pill fw-semibold" *ngIf="!isLoggedIn" (click)="login()">
              Login
            </button>
            <button class="btn btn-outline-light px-4 rounded-pill fw-semibold" *ngIf="isLoggedIn" (click)="logout()">
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>

    <div class="container mt-4" *ngIf="!isLoggedIn">
      <div class="alert alert-info shadow-sm border-0 d-flex align-items-center justify-content-between">
        <div>
          <strong>Authentication Required:</strong> Please login to access the portal.
        </div>
        <button class="btn btn-primary" (click)="login()">Login Now</button>
      </div>
      <div class="alert alert-danger mt-3" *ngIf="authError">
        <strong>Auth Error:</strong> {{ authError }}
      </div>
    </div>

    <main class="mb-5 pb-5">
      <router-outlet *ngIf="isLoggedIn"></router-outlet>
    </main>
  `
})
export class AppComponent {

  public authError: string = '';

  constructor(private oauthService: OAuthService, private cdr: ChangeDetectorRef) {
    this.oauthService.events.subscribe((e: OAuthEvent) => {
      console.log('OAuth Event:', e.type, e);
    });

    this.initAuth();
  }

  // ... (inside AppComponent)

  private initAuth() {
    this.oauthService.configure(authConfig);

    this.oauthService.loadDiscoveryDocument().then(() => {

      // Force tryLogin if there's a code in the URL
      this.oauthService.tryLogin({
        onTokenReceived: context => {
          console.log('Logged in successfully', context);
          this.oauthService.setupAutomaticSilentRefresh();
        },
        onLoginError: err => {
          this.authError = 'Login error: ' + JSON.stringify(err);
        }
      }).then(() => {
        if (!this.oauthService.hasValidAccessToken() && !window.location.search.includes('code=')) {
          console.log("No token and no code in URL.");
        }
      });

    }).catch(err => {
      this.authError = 'Discovery doc error: ' + JSON.stringify(err);
    });
  }

  get isLoggedIn() {
    return this.oauthService.hasValidAccessToken();
  }

  login() {
    this.oauthService.initCodeFlow();
  }

  logout() {
    this.oauthService.logOut();
  }
}