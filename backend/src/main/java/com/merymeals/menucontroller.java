package com.merymeals;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class MenuController {
    private final Map<String, MenuItem> menu = new LinkedHashMap<>();
    private final Map<String, String> branch = new ConcurrentHashMap<>();

    public MenuController() {
        add("tibs", "Special Tibs", "trad", 480); add("doro", "Doro Wat", "trad", 520);
        add("kitfo", "Special Kitfo", "trad", 550); add("beyaynetu", "Beyaynetu", "veg", 320);
        add("shiro", "Shiro Wat", "veg", 260); add("misir", "Misir Wat", "veg", 280);
        add("firfir", "Tibs Firfir", "special", 420); add("platter", "Mery Family Sharing Platter", "special", 1450);
        add("buna", "Ethiopian Buna", "drink", 140); add("shai", "Spiced Ethiopian Tea (Shai)", "drink", 90);
        add("spris", "Fresh Mango & Avocado Juice (Spris)", "drink", 150);
    }
    private void add(String id, String n, String c, int p) { menu.put(id, new MenuItem(id, n, c, p)); }

    @GetMapping("/menu")
    public Collection<MenuItem> all() { return menu.values(); }

    @PutMapping("/menu/{id}")
    public ResponseEntity<MenuItem> updatePrice(@PathVariable String id, @RequestBody Map<String, Integer> body) {
        MenuItem item = menu.get(id);
        Integer price = body.get("price");
        if (item == null || price == null || price < 0) return ResponseEntity.badRequest().build();
        item.setPrice(price);
        return ResponseEntity.ok(item);
    }

    @GetMapping("/branch")
    public Map<String, String> getBranch() { return branch; }

    @PutMapping("/branch")
    public Map<String, String> updateBranch(@RequestBody Map<String, String> body) {
        body.forEach((k, v) -> { if (v != null) branch.put(k, v); });
        return branch;
    }
}
