import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import QRCode from 'qrcode';

/**
 * Gerar código único de verificação
 */
export const generateCodigoVerificacao = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let codigo = '';
  for (let i = 0; i < 12; i++) {
    if (i > 0 && i % 4 === 0) codigo += '-';
    codigo += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return codigo;
};

/**
 * Gerar QR Code como Data URL
 */
export const generateQRCode = async (text) => {
  try {
    const qrCodeDataURL = await QRCode.toDataURL(text, {
      width: 200,
      margin: 1,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      }
    });
    return qrCodeDataURL;
  } catch (error) {
    console.error('Erro ao gerar QR Code:', error);
    throw error;
  }
};

/**
 * Gerar certificado em PDF
 * @param {Object} dados - Dados do certificado
 * @returns {Promise<Blob>} PDF blob
 */
export const gerarCertificadoPDF = async (dados) => {
  const {
    nomeAluno,
    nomeCurso,
    cargaHoraria,
    dataEmissao,
    instrutor,
    codigoVerificacao,
    logoEscola,
    nomeEscola
  } = dados;

  // Criar container temporário para o certificado
  const container = document.createElement('div');
  container.style.width = '1123px'; // A4 landscape
  container.style.height = '794px';
  container.style.padding = '60px';
  container.style.background = 'linear-gradient(135deg, #000000 0%, #1A1A1A 100%)';
  container.style.color = '#FFFFFF';
  container.style.fontFamily = 'Inter, sans-serif';
  container.style.position = 'absolute';
  container.style.left = '-9999px';
  container.style.border = '8px solid #FFD700';
  container.style.boxSizing = 'border-box';

  // Gerar QR Code
  const urlValidacao = `${window.location.origin}/validar-certificado/${codigoVerificacao}`;
  const qrCodeDataURL = await generateQRCode(urlValidacao);

  // HTML do certificado
  container.innerHTML = `
    <div style="text-align: center; height: 100%; display: flex; flex-direction: column; justify-content: space-between;">
      <!-- Header -->
      <div style="border-bottom: 3px solid #FFD700; padding-bottom: 20px; margin-bottom: 30px;">
        ${logoEscola ? `<img src="${logoEscola}" alt="Logo" style="height: 60px; margin-bottom: 10px;">` : ''}
        <h3 style="margin: 0; font-size: 24px; color: #FFD700; font-weight: 700;">${nomeEscola || 'Gospel Class'}</h3>
      </div>

      <!-- Título -->
      <div style="margin-bottom: 30px;">
        <h1 style="font-size: 48px; font-weight: 900; margin: 0; color: #FFD700; text-transform: uppercase; letter-spacing: 2px;">
          Certificado
        </h1>
        <p style="font-size: 20px; color: #B0B0B0; margin-top: 10px;">de Conclusão de Curso</p>
      </div>

      <!-- Conteúdo -->
      <div style="flex: 1; display: flex; flex-direction: column; justify-content: center;">
        <p style="font-size: 18px; margin-bottom: 20px; line-height: 1.6;">
          Certificamos que
        </p>
        <h2 style="font-size: 36px; font-weight: 700; color: #FFD700; margin: 10px 0 20px 0; text-transform: uppercase;">
          ${nomeAluno}
        </h2>
        <p style="font-size: 18px; margin-bottom: 10px; line-height: 1.6;">
          concluiu com êxito o curso
        </p>
        <h3 style="font-size: 28px; font-weight: 600; margin: 10px 0; color: #FFFFFF;">
          ${nomeCurso}
        </h3>
        <p style="font-size: 16px; color: #B0B0B0; margin-top: 20px;">
          com carga horária de <strong style="color: #FFD700;">${cargaHoraria}</strong>
        </p>
      </div>

      <!-- Footer -->
      <div style="display: flex; justify-content: space-between; align-items: flex-end; padding-top: 30px; border-top: 3px solid #FFD700;">
        <div style="text-align: left; flex: 1;">
          <div style="border-top: 2px solid #FFD700; padding-top: 10px; width: 200px;">
            <p style="margin: 0; font-size: 14px; color: #B0B0B0;">Assinatura do Instrutor</p>
            <p style="margin: 5px 0 0 0; font-size: 16px; font-weight: 600;">${instrutor?.nome || 'Instrutor'}</p>
          </div>
        </div>

        <div style="text-align: center;">
          <img src="${qrCodeDataURL}" alt="QR Code" style="width: 100px; height: 100px; margin-bottom: 5px;">
          <p style="margin: 0; font-size: 12px; color: #B0B0B0;">Código: ${codigoVerificacao}</p>
        </div>

        <div style="text-align: right; flex: 1;">
          <p style="margin: 0; font-size: 14px; color: #B0B0B0;">Data de Emissão</p>
          <p style="margin: 5px 0 0 0; font-size: 16px; font-weight: 600;">${dataEmissao}</p>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(container);

  // Gerar canvas do certificado
  const canvas = await html2canvas(container, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: null
  });

  // Remover container temporário
  document.body.removeChild(container);

  // Criar PDF
  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4'
  });

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();

  pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);

  return pdf.output('blob');
};

/**
 * Download do certificado
 */
export const downloadCertificado = async (dados, filename) => {
  try {
    const pdfBlob = await gerarCertificadoPDF(dados);
    const url = URL.createObjectURL(pdfBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename || `certificado_${dados.codigoVerificacao}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Erro ao fazer download do certificado:', error);
    throw error;
  }
};

/**
 * Compartilhar certificado (gera imagem PNG)
 */
export const compartilharCertificado = async (dados) => {
  try {
    const pdfBlob = await gerarCertificadoPDF(dados);
    
    if (navigator.share) {
      const file = new File([pdfBlob], `certificado_${dados.codigoVerificacao}.pdf`, {
        type: 'application/pdf'
      });
      
      await navigator.share({
        title: 'Meu Certificado',
        text: `Concluí o curso ${dados.nomeCurso}!`,
        files: [file]
      });
    } else {
      // Fallback: download
      await downloadCertificado(dados);
    }
  } catch (error) {
    console.error('Erro ao compartilhar certificado:', error);
    throw error;
  }
};
