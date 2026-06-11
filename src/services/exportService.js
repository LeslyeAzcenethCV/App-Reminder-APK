import { Alert, Platform, Share } from 'react-native';
import { nowText } from '../utils/dateUtils';

let Print = null;
let Sharing = null;

try {
  Print = require('expo-print');
} catch {
  Print = null;
}

try {
  Sharing = require('expo-sharing');
} catch {
  Sharing = null;
}

function showMessage(message) {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    window.alert(message);
  } else {
    Alert.alert('MediReminder', message);
  }
}

export function formatHistoryAsText(history, userEmail) {
  const header = `Historial de tomas - MediReminder\nUsuario: ${userEmail}\nFecha de exportación: ${nowText()}\n\n`;

  if (!history.length) return header + 'Sin registros de tomas.';

  return header + history.map((item, index) => {
    return `${index + 1}. ${item.medicationName}\n   Dosis: ${item.dose}\n   Fecha: ${item.takenAt}\n   Estado: ${item.status}`;
  }).join('\n\n');
}

function escapeHtml(value) {
  return String(value || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function buildHistoryHtml(history, userEmail) {
  const rows = history.length
    ? history.map((item, index) => `
      <tr>
        <td>${index + 1}</td>
        <td>${escapeHtml(item.medicationName)}</td>
        <td>${escapeHtml(item.dose)}</td>
        <td>${escapeHtml(item.takenAt)}</td>
        <td>${escapeHtml(item.status)}</td>
      </tr>
    `).join('')
    : `<tr><td colspan="5">Sin registros de tomas.</td></tr>`;

  return `
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>Historial MediReminder</title>
        <style>
          body { font-family: Arial, sans-serif; color: #1D1B20; padding: 32px; }
          h1 { color: #6750A4; margin-bottom: 4px; }
          .subtitle { color: #79747E; margin-bottom: 24px; }
          table { width: 100%; border-collapse: collapse; margin-top: 18px; }
          th, td { border: 1px solid #CAC4D0; padding: 10px; text-align: left; font-size: 13px; }
          th { background: #EADDFF; color: #1D1B20; }
          .footer { margin-top: 24px; color: #79747E; font-size: 12px; }
        </style>
      </head>
      <body>
        <h1>Historial de tomas - MediReminder</h1>
        <div class="subtitle">
          Usuario: ${escapeHtml(userEmail)}<br/>
          Fecha de exportación: ${escapeHtml(nowText())}
        </div>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Medicamento</th>
              <th>Dosis</th>
              <th>Fecha</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
        <div class="footer">
          Documento generado desde MediReminder. Para guardarlo como PDF, selecciona "Guardar como PDF" en el cuadro de impresión.
        </div>
      </body>
    </html>
  `;
}

export function exportHistoryPdf(history, userEmail) {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    const printWindow = window.open('', '_blank');

    if (!printWindow) {
      showMessage('El navegador bloqueó la ventana emergente. Permite ventanas emergentes para generar el PDF.');
      return;
    }

    printWindow.document.open();
    printWindow.document.write(buildHistoryHtml(history, userEmail));
    printWindow.document.close();
    printWindow.focus();

    setTimeout(() => {
      printWindow.print();
    }, 300);

    return;
  }

  shareHistory(history, userEmail);
}

export function downloadHistoryTxt(history, userEmail) {
  const text = formatHistoryAsText(history, userEmail);

  if (Platform.OS === 'web' && typeof document !== 'undefined') {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'historial_medireminder.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showMessage('Historial descargado correctamente.');
  }
}

export async function shareHistory(history, userEmail) {
  const text = formatHistoryAsText(history, userEmail);

  if (Platform.OS === 'web') {
    downloadHistoryTxt(history, userEmail);
    return;
  }

  try {
    await Share.share({
      title: 'Historial MediReminder',
      message: text
    });
  } catch {
    Alert.alert('Compartir', 'No fue posible compartir el historial.');
  }
}

export async function shareHistoryToWhatsApp(history, userEmail, target = 'web') {
  const html = buildHistoryHtml(history, userEmail);

  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    // En PC el navegador no puede adjuntar archivos automáticamente a WhatsApp.
    // Se genera el PDF y luego se abre WhatsApp Desktop o WhatsApp Web para adjuntarlo manualmente.
    exportHistoryPdf(history, userEmail);

    setTimeout(() => {
      window.alert(
        'El PDF se abrió para guardarlo. Después, adjúntalo manualmente en WhatsApp.'
      );

      if (target === 'desktop') {
        window.location.href = 'whatsapp://send?text=Hola, comparto mi historial de MediReminder en PDF.';
      } else {
        window.open('https://web.whatsapp.com/', '_blank');
      }
    }, 700);

    return;
  }

  try {
    if (!Print || !Sharing) {
      Alert.alert(
        'Compartir PDF',
        'No están disponibles los módulos necesarios para compartir el PDF.'
      );
      return;
    }

    const result = await Print.printToFileAsync({ html });
    const canShare = await Sharing.isAvailableAsync();

    if (!canShare) {
      Alert.alert(
        'Compartir PDF',
        'No está disponible la opción de compartir archivos en este dispositivo.'
      );
      return;
    }

    await Sharing.shareAsync(result.uri, {
      mimeType: 'application/pdf',
      UTI: 'com.adobe.pdf',
      dialogTitle: 'Compartir historial MediReminder'
    });
  } catch (error) {
    Alert.alert('Compartir PDF', 'No fue posible generar o compartir el PDF.');
  }
}
