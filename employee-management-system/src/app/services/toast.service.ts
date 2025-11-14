// src/app/services/toast.service.ts
import { Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarRef, SimpleSnackBar } from '@angular/material/snack-bar';

interface ToastItem {
  message: string;
  statusCode: number;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private queue: ToastItem[] = [];
  private isShowing = false;

  constructor(private snackBar: MatSnackBar) {}

  show(message: string, statusCode: number) {
    this.queue.push({ message, statusCode });

    // Only trigger showNext if nothing is showing
    if (!this.isShowing) {
      this.showNext();
    }
  }

  private showNext() {
    if (this.isShowing) return;

    const nextToast = this.queue.shift();
    if (!nextToast) return;

    this.isShowing = true;

    const isSuccess = nextToast.statusCode >= 200 && nextToast.statusCode < 300;

    const snackBarRef: MatSnackBarRef<SimpleSnackBar> = this.snackBar.open(
      `${isSuccess ? '✅' : '❌'} [${nextToast.statusCode}] ${nextToast.message}`,
      undefined, // <-- no action button
      {
        duration: 4000,
        panelClass: isSuccess ? ['success-snackbar'] : ['error-snackbar'],
        horizontalPosition: 'right',
        verticalPosition: 'top',
      }
    );

    snackBarRef.afterDismissed().subscribe(() => {
      this.isShowing = false;
      this.showNext();
    });
  }
}
