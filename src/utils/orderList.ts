import { Category, OrderItem, Product } from '../types/pharmacy';

export function addOrUpdateOrderItem(
  items: OrderItem[],
  product: Product,
  categoryMap: Record<string, Category>,
  quantityDelta = 1
): OrderItem[] {
  if (quantityDelta <= 0) {
    return items;
  }

  const existingIndex = items.findIndex((item) => item.productId === product.id);
  if (existingIndex >= 0) {
    return items.map((item, idx) =>
      idx === existingIndex
        ? { ...item, quantity: Math.min(99, item.quantity + quantityDelta) }
        : item
    );
  }

  const newItem: OrderItem = {
    productId: product.id,
    name: product.name,
    presentation: product.presentation,
    categoryName: categoryMap[product.categoryId]?.name ?? 'Catálogo Geral',
    imageUrl: product.imageUrl,
    dispensing: product.dispensing,
    quantity: Math.min(99, quantityDelta),
  };

  return [...items, newItem];
}

export function setOrderItemQuantity(
  items: OrderItem[],
  productId: string,
  nextQuantity: number
): OrderItem[] {
  if (nextQuantity <= 0) {
    return items.filter((item) => item.productId !== productId);
  }
  const clamped = Math.min(99, Math.floor(nextQuantity));
  return items.map((item) =>
    item.productId === productId ? { ...item, quantity: clamped } : item
  );
}

export function removeOrderItem(items: OrderItem[], productId: string): OrderItem[] {
  return items.filter((item) => item.productId !== productId);
}

export function getOrderSummaryStats(items: OrderItem[]): {
  referencesCount: number;
  totalUnits: number;
  hasRxItems: boolean;
} {
  return {
    referencesCount: items.length,
    totalUnits: items.reduce((acc, item) => acc + item.quantity, 0),
    hasRxItems: items.some((item) => item.dispensing === 'rx'),
  };
}

export interface ClientProfileSummary {
  name?: string;
  phone?: string;
}

export function formatOrderSummaryText(
  items: OrderItem[],
  clientProfile?: ClientProfileSummary
): string {
  if (items.length === 0) {
    return 'Lista de pedido vazia.';
  }
  const lines = ['JfComercial — Consulta de Disponibilidade e Pedido'];

  const cleanName = clientProfile?.name?.trim();
  const cleanPhone = clientProfile?.phone?.trim();
  if (cleanName || cleanPhone) {
    const profileParts = [
      cleanName ? `Utente: ${cleanName}` : '',
      cleanPhone ? `Contacto: ${cleanPhone}` : '',
    ].filter(Boolean);
    lines.push(profileParts.join(' · '));
  }

  lines.push(
    ...items.map(
      (item, index) =>
        `${index + 1}. ${item.name} (${item.presentation}) — Quantidade: ${item.quantity}`
    )
  );
  const stats = getOrderSummaryStats(items);
  lines.push(
    `Total: ${stats.referencesCount} referência(s) · ${stats.totalUnits} unidade(s)`
  );
  if (stats.hasRxItems) {
    lines.push('Nota: Inclui produto(s) sujeito(s) a prescrição médica.');
  }
  lines.push('Por favor confirmem a disponibilidade em loja e o valor total para entrega/levantamento.');
  return lines.join('\n');
}

export const ALLOWED_PRESCRIPTION_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
];

export const MAX_PRESCRIPTION_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export function validatePrescriptionFile(file: {
  name: string;
  type: string;
  size: number;
}): { valid: boolean; error?: string } {
  if (file.size <= 0) {
    return { valid: false, error: 'O ficheiro seleccionado encontra-se vazio.' };
  }
  if (file.size > MAX_PRESCRIPTION_SIZE_BYTES) {
    return {
      valid: false,
      error: 'O ficheiro excede o limite máximo permitido de 10 MB.',
    };
  }
  const lowerName = file.name.toLowerCase();
  const hasAllowedExtension =
    lowerName.endsWith('.jpg') ||
    lowerName.endsWith('.jpeg') ||
    lowerName.endsWith('.png') ||
    lowerName.endsWith('.webp') ||
    lowerName.endsWith('.pdf');

  if (!ALLOWED_PRESCRIPTION_TYPES.includes(file.type) && !hasAllowedExtension) {
    return {
      valid: false,
      error: 'Formato não suportado. Utilize imagens JPG, PNG, WEBP ou documento PDF.',
    };
  }
  return { valid: true };
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
