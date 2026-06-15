package org.example.service;

import com.itextpdf.text.Chunk;
import com.itextpdf.text.Document;
import com.itextpdf.text.DocumentException;
import com.itextpdf.text.Paragraph;
import com.itextpdf.text.pdf.PdfPTable;
import com.itextpdf.text.pdf.PdfWriter;
import jakarta.servlet.http.HttpServletResponse;
import org.example.domain.Ticket;
import org.springframework.stereotype.Service;
import java.io.IOException;
import java.io.OutputStream;
import java.time.format.DateTimeFormatter;

@Service
public class PdfServiceImpl implements PdfService {

    public void generatePdf(Ticket ticket, HttpServletResponse response) {

        try {
            OutputStream o = response.getOutputStream();

            response.setCharacterEncoding("UTF-8");
            response.setContentType("application/pdf");
            response.setHeader(
                    "Content-Disposition",
                    "attachment; filename=ticket-" + ticket.getId() + ".pdf"
            );

            Document pdf = new Document();
            PdfWriter.getInstance(pdf, o);

            pdf.open();
            pdf.add(new Paragraph("The Cinnabon Theater - ticket receipt"));
            pdf.add(Chunk.NEWLINE);

            PdfPTable table = new PdfPTable(2);
            table.setWidthPercentage(100);

            table.addCell("Ticket ID");
            table.addCell(String.valueOf(ticket.getId()));

            table.addCell("Movie");
            table.addCell(ticket.getMovieScreening().getMovie().getName());

            table.addCell("Date");
            table.addCell(
                    ticket.getMovieScreening()
                            .getStartTime()
                            .toLocalDate()
                            .toString()
            );

            table.addCell("Time");
            table.addCell(
                    ticket.getMovieScreening()
                            .getStartTime()
                            .toLocalTime()
                            .toString()
            );

            table.addCell("Room");
            table.addCell(
                    String.valueOf(
                            ticket.getMovieScreening()
                                    .getScreeningRoom()
                                    .getRoomNumber()
                    )
            );

            table.addCell("Seat");
            table.addCell(
                    ticket.getSeat().getNumber()
                            + ticket.getSeat().getRow()
            );

            table.addCell("Duration");
            table.addCell(
                    ticket.getMovieScreening()
                            .getMovie()
                            .getDuration() + " min"
            );

            table.addCell("Price");
            table.addCell(ticket.getPrice() + " zl");

            table.addCell("Purchase date");
            table.addCell(ticket.getCreatedAt().format(
                    DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")
            ));

            table.addCell("Customer");
            table.addCell(ticket.getUser().getEmail());

            pdf.add(table);

            pdf.close();
            o.close();

        } catch (IOException | DocumentException e) {
            throw new RuntimeException(e);
        }
    }
}

