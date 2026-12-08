package com.merymeals;

import jakarta.validation.Valid;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {
    private final Map<String, DeliveryOrder> orders = new ConcurrentHashMap<>();

    @PostMapping
    public ResponseEntity<DeliveryOrder> create(@Valid @RequestBody DeliveryOrder o) {
        if (o.getRef() == null || o.getRef().isBlank()) o.setRef("MM-" + UUID.randomUUID().toString().substring(0, 5).toUpperCase());
        o.setStatus("CONFIRMED");
        orders.put(o.getRef(), o);
        return ResponseEntity.status(HttpStatus.CREATED).body(o);
    }

    @GetMapping
    public Collection<DeliveryOrder> list() { return orders.values(); }

    @GetMapping("/{ref}")
    public ResponseEntity<DeliveryOrder> get(@PathVariable String ref) {
        return Optional.ofNullable(orders.get(ref)).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    /** Status: CONFIRMED -> PREPARING -> OUT_FOR_DELIVERY; "delayed" toggles the customer delay banner. */
    @PutMapping("/{ref}/status")
    public ResponseEntity<DeliveryOrder> status(@PathVariable String ref, @RequestBody Map<String, Object> body) {
        DeliveryOrder o = orders.get(ref);
        if (o == null) return ResponseEntity.notFound().build();
        if (body.get("status") instanceof String s) o.setStatus(s);
        if (body.get("delayed") instanceof Boolean d) o.setDelayed(d);
        return ResponseEntity.ok(o);
    }
}
