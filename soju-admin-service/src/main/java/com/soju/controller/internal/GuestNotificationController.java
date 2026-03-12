package com.soju.controller.internal;

import com.soju.model.GuestNotification;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/internal/guest-notify")
@RequiredArgsConstructor
public class GuestNotificationController {

    private final SimpMessagingTemplate messagingTemplate;

    @PostMapping
    public String sendNotifyToStaff(@RequestBody GuestNotification noti) {
        messagingTemplate.convertAndSend("/guest-notify", noti);
        return "send OK!";
    }
}
