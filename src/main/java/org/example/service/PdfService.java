package org.example.service;

import jakarta.servlet.http.HttpServletResponse;
import org.example.domain.Ticket;

public interface PdfService {
    void generatePdf(Ticket ticket, HttpServletResponse response);
}
