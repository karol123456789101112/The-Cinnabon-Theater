package org.example.service;

import jakarta.servlet.http.HttpServletResponse;
import org.example.Dto.CreateTicketDto;
import org.example.Dto.TicketResponseDto;
import org.example.Dto.TicketUserResponseDto;

import java.util.List;

public interface TicketService {
    TicketResponseDto addTicket(CreateTicketDto dto);
    List<TicketResponseDto> getAllActiveTickets();
    void cancelTicket(long id);
    List<TicketUserResponseDto> getAllUserTickets(String email);
    void generateTicketPdf(long ticketId, String email, HttpServletResponse response);
    void refundTicket(long ticketId, String email);
}
