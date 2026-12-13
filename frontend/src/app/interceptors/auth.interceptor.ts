
import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith('http://localhost:8080/')) {
    return next(req);
  }

  const credenciais = btoa('admin:MakerLab2026!');

  const requisicaoComAutenticacao = req.clone({
    setHeaders: {
      Authorization: `Basic ${credenciais}`
    }
  });

  return next(requisicaoComAutenticacao);
};
