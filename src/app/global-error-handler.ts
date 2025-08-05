// src/app/global-error-handler.ts
import { ErrorHandler, Injectable } from '@angular/core';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  handleError(error: any): void {
    console.error('An unhandled error occurred:', error);
    // You can log the error to a service here
    // e.g., this.errorService.log(error);
    // or show a user-friendly message
  }
}