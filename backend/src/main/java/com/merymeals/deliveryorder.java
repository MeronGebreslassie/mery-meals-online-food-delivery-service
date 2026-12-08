package com.merymeals;

import jakarta.validation.constraints.NotBlank;
import java.util.List;

/** A customer delivery order. Fields mirror the JSON sent by js/app.js. */
public class DeliveryOrder {
    public static class Line { public String id; public int qty; public int unitPrice; }

    private String ref;
    @NotBlank private String name;
    @NotBlank private String phone;
    @NotBlank private String area;
    private String notes, zone, promo;
    private List<Line> items;
    private int subtotal, deliveryFee, discount, total;
    private String status = "CONFIRMED";
    private boolean delayed;

    public String getRef() { return ref; } public void setRef(String v) { ref = v; }
    public String getName() { return name; } public void setName(String v) { name = v; }
    public String getPhone() { return phone; } public void setPhone(String v) { phone = v; }
    public String getArea() { return area; } public void setArea(String v) { area = v; }
    public String getNotes() { return notes; } public void setNotes(String v) { notes = v; }
    public String getZone() { return zone; } public void setZone(String v) { zone = v; }
    public String getPromo() { return promo; } public void setPromo(String v) { promo = v; }
    public List<Line> getItems() { return items; } public void setItems(List<Line> v) { items = v; }
    public int getSubtotal() { return subtotal; } public void setSubtotal(int v) { subtotal = v; }
    public int getDeliveryFee() { return deliveryFee; } public void setDeliveryFee(int v) { deliveryFee = v; }
    public int getDiscount() { return discount; } public void setDiscount(int v) { discount = v; }
    public int getTotal() { return total; } public void setTotal(int v) { total = v; }
    public String getStatus() { return status; } public void setStatus(String v) { status = v; }
    public boolean isDelayed() { return delayed; } public void setDelayed(boolean v) { delayed = v; }
}
