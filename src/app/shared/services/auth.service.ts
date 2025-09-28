import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';

export interface AuthStatus {
  linked: boolean;
  email?: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'https://localhost:7269';
  http = inject(HttpClient);

  private state = signal<AuthStatus>({ linked: false });

  linked = computed(() => this.state().linked);
  email = computed(() => this.state().email);

  loginWithGoogle(): void {
    window.location.href = `${this.apiUrl}/auth/google/login`;
  }

  getStatus(): Observable<AuthStatus> {
    return this.http.get<AuthStatus>(`${this.apiUrl}/auth/status`, {
      withCredentials: true, // session cookie lazım
    });
  }

  refreshStatus(): void {
    this.getStatus().subscribe((s) => this.state.set(s));
  }

  // this.http.post(`${this.apiUrl}/email/send`, body, { withCredentials: true });
  disconnect(): Observable<any> {
    return this.http.delete(`${this.apiUrl}/auth/google`, {
      withCredentials: true,
    });
  }
}
