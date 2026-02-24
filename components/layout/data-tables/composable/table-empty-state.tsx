"use client"

interface TableEmptyStateProps {
  colSpan: number;
}

/**
 * Wiersz fallback renderowany, gdy tabela nie ma danych.
 */
export const TableEmptyState = ({ colSpan }: TableEmptyStateProps) => (
  <tr>
    <td colSpan={colSpan} className="p-10 text-center text-white/20 italic">
      Brak rekordów do wyświetlenia
    </td>
  </tr>
);
