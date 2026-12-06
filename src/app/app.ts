import { Component, OnInit, inject } from '@angular/core';
import { SplashScreenService } from './service/splash.screen.service';

@Component({
  selector: 'app-root',
  standalone: false,
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App implements OnInit {
  protected readonly splashService = inject(SplashScreenService);

  ngOnInit(): void {
    // Приложение загрузилось (Keycloak инициализируется до bootstrap) —
    // SplashScreen скроется не раньше 5 секунд после старта.
    this.splashService.markAppReady();
  }
}
