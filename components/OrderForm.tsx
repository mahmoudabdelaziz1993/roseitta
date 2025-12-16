"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useInView } from "@/hooks/useInView";
import { CheckCircle, MessageCircle, Upload, X, ImageIcon } from "lucide-react";

// WhatsApp number (without + or spaces)
const WHATSAPP_NUMBER = "201016699641";

interface PhotoWithNote {
    id: string;
    file: File;
    preview: string;
    note: string;
}

export function OrderForm() {
    const { ref, isInView } = useInView();
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [photos, setPhotos] = useState<PhotoWithNote[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        occasion: "",
        eventDate: "",
        description: "",
        budget: "",
        referral: "",
    });

    const handleInputChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files) return;

        const newPhotos: PhotoWithNote[] = Array.from(files).map((file) => ({
            id: Math.random().toString(36).substring(7),
            file,
            preview: URL.createObjectURL(file),
            note: "",
        }));

        setPhotos((prev) => [...prev, ...newPhotos].slice(0, 5)); // Max 5 photos

        // Reset file input
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const handlePhotoNoteChange = (id: string, note: string) => {
        setPhotos((prev) =>
            prev.map((photo) => (photo.id === id ? { ...photo, note } : photo))
        );
    };

    const removePhoto = (id: string) => {
        setPhotos((prev) => {
            const photo = prev.find((p) => p.id === id);
            if (photo) {
                URL.revokeObjectURL(photo.preview);
            }
            return prev.filter((p) => p.id !== id);
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Build photo notes section
        const photoNotesSection = photos.length > 0
            ? `\n*Inspiration Photos (${photos.length}):*\n${photos
                .map((photo, index) => `📷 Photo ${index + 1}: ${photo.note || "No description provided"}`)
                .join("\n")}\n\n⚠️ *Please attach the ${photos.length} photo(s) after sending this message.*`
            : "";

        // Build WhatsApp message
        const message = `🌸 *New Custom Order Inquiry - Roseitta*

*Customer Details:*
• Name: ${formData.firstName} ${formData.lastName}
• Email: ${formData.email}
• Phone: ${formData.phone || "Not provided"}

*Order Details:*
• Occasion: ${formData.occasion || "Not specified"}
• Event Date: ${formData.eventDate || "Not specified"}
• Budget: ${formData.budget || "Not specified"}
• Found Us Via: ${formData.referral || "Not specified"}

*Vision Description:*
${formData.description}
${photoNotesSection}

---
Sent from Roseitta Website`;

        // Encode message for URL
        const encodedMessage = encodeURIComponent(message);

        // Open WhatsApp with pre-filled message
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
        window.open(whatsappUrl, "_blank");

        setIsSubmitted(true);
    };

    // Get minimum date (2 months from now)
    const getMinDate = () => {
        const date = new Date();
        date.setMonth(date.getMonth() + 2);
        return date.toISOString().split("T")[0];
    };

    return (
        <section id="order" className="py-24 bg-ivory-warm relative">
            {/* Top border accent */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blush to-transparent" />

            <div className="container mx-auto px-6">
                {/* Header */}
                <div
                    ref={ref}
                    className={`text-center mb-12 transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    <span className="font-[family-name:var(--font-cormorant)] text-sm italic text-sage tracking-[0.2em] uppercase mb-2 block">
                        Begin Your Journey
                    </span>
                    <h2 className="font-[family-name:var(--font-cormorant)] text-4xl md:text-5xl text-charcoal relative inline-block">
                        Request a Custom Piece
                        <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-16 h-px bg-gradient-to-r from-transparent via-blush to-transparent" />
                    </h2>
                </div>

                {/* Form Card */}
                <Card
                    className={`max-w-3xl mx-auto border-espresso/10 bg-white shadow-lg transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                    style={{ transitionDelay: "200ms" }}
                >
                    {!isSubmitted ? (
                        <>
                            <CardHeader className="text-center border-b border-espresso/10 pb-6">
                                <CardTitle className="font-[family-name:var(--font-cormorant)] text-2xl font-normal text-charcoal">
                                    Custom Order Inquiry
                                </CardTitle>
                                <CardDescription className="text-warm-gray">
                                    Share your vision with us, and let&apos;s create something extraordinary together.
                                </CardDescription>
                            </CardHeader>

                            <CardContent className="pt-8">
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        {/* First Name */}
                                        <div className="space-y-2">
                                            <Label htmlFor="firstName" className="font-[family-name:var(--font-cormorant)] uppercase tracking-wider text-xs text-charcoal">
                                                First Name <span className="text-blush">*</span>
                                            </Label>
                                            <Input
                                                id="firstName"
                                                placeholder="Your first name"
                                                required
                                                value={formData.firstName}
                                                onChange={(e) => handleInputChange("firstName", e.target.value)}
                                                className="bg-ivory border-blush/20 focus:border-blush focus:ring-blush-light"
                                            />
                                        </div>

                                        {/* Last Name */}
                                        <div className="space-y-2">
                                            <Label htmlFor="lastName" className="font-[family-name:var(--font-cormorant)] uppercase tracking-wider text-xs text-charcoal">
                                                Last Name <span className="text-blush">*</span>
                                            </Label>
                                            <Input
                                                id="lastName"
                                                placeholder="Your last name"
                                                required
                                                value={formData.lastName}
                                                onChange={(e) => handleInputChange("lastName", e.target.value)}
                                                className="bg-ivory border-blush/20 focus:border-blush focus:ring-blush-light"
                                            />
                                        </div>

                                        {/* Email */}
                                        <div className="space-y-2">
                                            <Label htmlFor="email" className="font-[family-name:var(--font-cormorant)] uppercase tracking-wider text-xs text-charcoal">
                                                Email Address <span className="text-blush">*</span>
                                            </Label>
                                            <Input
                                                id="email"
                                                type="email"
                                                placeholder="your@email.com"
                                                required
                                                value={formData.email}
                                                onChange={(e) => handleInputChange("email", e.target.value)}
                                                className="bg-ivory border-blush/20 focus:border-blush focus:ring-blush-light"
                                            />
                                        </div>

                                        {/* Phone */}
                                        <div className="space-y-2">
                                            <Label htmlFor="phone" className="font-[family-name:var(--font-cormorant)] uppercase tracking-wider text-xs text-charcoal">
                                                Phone Number
                                            </Label>
                                            <Input
                                                id="phone"
                                                type="tel"
                                                placeholder="+1 (555) 000-0000"
                                                value={formData.phone}
                                                onChange={(e) => handleInputChange("phone", e.target.value)}
                                                className="bg-ivory border-blush/20 focus:border-blush focus:ring-blush-light"
                                            />
                                        </div>

                                        {/* Occasion */}
                                        <div className="space-y-2">
                                            <Label htmlFor="occasion" className="font-[family-name:var(--font-cormorant)] uppercase tracking-wider text-xs text-charcoal">
                                                Occasion Type <span className="text-blush">*</span>
                                            </Label>
                                            <Select required onValueChange={(value) => handleInputChange("occasion", value)}>
                                                <SelectTrigger className="bg-ivory border-blush/20 focus:border-blush focus:ring-blush-light">
                                                    <SelectValue placeholder="Select your occasion" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="Wedding / Bridal">Wedding / Bridal</SelectItem>
                                                    <SelectItem value="Christening / Baptism">Christening / Baptism</SelectItem>
                                                    <SelectItem value="Anniversary">Anniversary</SelectItem>
                                                    <SelectItem value="Quinceañera">Quinceañera</SelectItem>
                                                    <SelectItem value="Home & Linens">Home & Linens</SelectItem>
                                                    <SelectItem value="Other Special Occasion">Other Special Occasion</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>

                                        {/* Event Date */}
                                        <div className="space-y-2">
                                            <Label htmlFor="eventDate" className="font-[family-name:var(--font-cormorant)] uppercase tracking-wider text-xs text-charcoal">
                                                Event Date <span className="text-blush">*</span>
                                            </Label>
                                            <Input
                                                id="eventDate"
                                                type="date"
                                                min={getMinDate()}
                                                required
                                                value={formData.eventDate}
                                                onChange={(e) => handleInputChange("eventDate", e.target.value)}
                                                className="bg-ivory border-blush/20 focus:border-blush focus:ring-blush-light"
                                            />
                                        </div>
                                    </div>

                                    {/* Description */}
                                    <div className="space-y-2">
                                        <Label htmlFor="description" className="font-[family-name:var(--font-cormorant)] uppercase tracking-wider text-xs text-charcoal">
                                            Describe Your Vision <span className="text-blush">*</span>
                                        </Label>
                                        <Textarea
                                            id="description"
                                            placeholder="Tell us about your dream piece—colors, motifs, special elements, or any inspiration images you have in mind..."
                                            required
                                            value={formData.description}
                                            onChange={(e) => handleInputChange("description", e.target.value)}
                                            className="min-h-32 bg-ivory border-blush/20 focus:border-blush focus:ring-blush-light"
                                        />
                                    </div>

                                    {/* Photo Upload Section */}
                                    <div className="space-y-4">
                                        <Label className="font-[family-name:var(--font-cormorant)] uppercase tracking-wider text-xs text-charcoal flex items-center gap-2">
                                            <ImageIcon className="w-4 h-4" />
                                            Inspiration Photos
                                            <span className="text-soft-gray font-normal lowercase tracking-normal">(up to 5 images)</span>
                                        </Label>

                                        {/* Upload Button */}
                                        <div
                                            onClick={() => fileInputRef.current?.click()}
                                            className="border-2 border-dashed border-blush/30 rounded-lg p-6 text-center cursor-pointer hover:border-blush/50 hover:bg-blush-light/20 transition-all"
                                        >
                                            <Upload className="w-8 h-8 mx-auto mb-2 text-blush" />
                                            <p className="text-sm text-warm-gray">
                                                Click to upload inspiration photos
                                            </p>
                                            <p className="text-xs text-soft-gray mt-1">
                                                JPG, PNG, or WEBP
                                            </p>
                                            <input
                                                ref={fileInputRef}
                                                type="file"
                                                accept="image/*"
                                                multiple
                                                onChange={handlePhotoUpload}
                                                className="hidden"
                                            />
                                        </div>

                                        {/* Photo Previews with Notes */}
                                        {photos.length > 0 && (
                                            <div className="space-y-4">
                                                {photos.map((photo, index) => (
                                                    <div
                                                        key={photo.id}
                                                        className="flex gap-4 p-4 bg-ivory rounded-lg border border-espresso/10"
                                                    >
                                                        {/* Image Preview */}
                                                        <div className="relative w-24 h-24 flex-shrink-0 rounded-md overflow-hidden">
                                                            <Image
                                                                src={photo.preview}
                                                                alt={`Inspiration ${index + 1}`}
                                                                fill
                                                                className="object-cover"
                                                            />
                                                            <button
                                                                type="button"
                                                                onClick={() => removePhoto(photo.id)}
                                                                className="absolute -top-1 -right-1 w-5 h-5 bg-blush text-white rounded-full flex items-center justify-center hover:bg-blush-dark transition-colors"
                                                            >
                                                                <X className="w-3 h-3" />
                                                            </button>
                                                        </div>

                                                        {/* Note Input */}
                                                        <div className="flex-1 space-y-1">
                                                            <Label className="text-xs text-warm-gray">
                                                                Photo {index + 1} Notes
                                                            </Label>
                                                            <Textarea
                                                                placeholder="Describe what you like about this image..."
                                                                value={photo.note}
                                                                onChange={(e) => handlePhotoNoteChange(photo.id, e.target.value)}
                                                                className="min-h-16 text-sm bg-white border-blush/20 focus:border-blush focus:ring-blush-light"
                                                            />
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-6">
                                        {/* Budget */}
                                        <div className="space-y-2">
                                            <Label htmlFor="budget" className="font-[family-name:var(--font-cormorant)] uppercase tracking-wider text-xs text-charcoal">
                                                Budget Range
                                            </Label>
                                            <Select onValueChange={(value) => handleInputChange("budget", value)}>
                                                <SelectTrigger className="bg-ivory border-blush/20 focus:border-blush focus:ring-blush-light">
                                                    <SelectValue placeholder="Select budget range" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="$1,000 - $2,000">$1,000 - $2,000</SelectItem>
                                                    <SelectItem value="$2,000 - $5,000">$2,000 - $5,000</SelectItem>
                                                    <SelectItem value="$5,000 - $10,000">$5,000 - $10,000</SelectItem>
                                                    <SelectItem value="$10,000+">$10,000+</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>

                                        {/* Referral */}
                                        <div className="space-y-2">
                                            <Label htmlFor="referral" className="font-[family-name:var(--font-cormorant)] uppercase tracking-wider text-xs text-charcoal">
                                                How Did You Find Us?
                                            </Label>
                                            <Select onValueChange={(value) => handleInputChange("referral", value)}>
                                                <SelectTrigger className="bg-ivory border-blush/20 focus:border-blush focus:ring-blush-light">
                                                    <SelectValue placeholder="Select an option" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="Instagram">Instagram</SelectItem>
                                                    <SelectItem value="Pinterest">Pinterest</SelectItem>
                                                    <SelectItem value="Google Search">Google Search</SelectItem>
                                                    <SelectItem value="Friend / Family">Friend / Family</SelectItem>
                                                    <SelectItem value="Wedding Planner">Wedding Planner</SelectItem>
                                                    <SelectItem value="Other">Other</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>

                                    {/* Submit */}
                                    <div className="pt-4 text-center">
                                        <Button
                                            type="submit"
                                            size="lg"
                                            className="bg-gradient-to-r from-blush to-blush-dark text-white hover:opacity-90 font-[family-name:var(--font-cormorant)] uppercase tracking-widest text-sm px-12 gap-2"
                                        >
                                            <MessageCircle className="w-4 h-4" />
                                            Send via WhatsApp
                                        </Button>
                                        <p className="text-sm text-soft-gray mt-4">
                                            {photos.length > 0
                                                ? `Your inquiry will open in WhatsApp. Please attach your ${photos.length} photo(s) after sending the message.`
                                                : "Your inquiry will open in WhatsApp. Please allow 8-12 weeks for custom pieces."
                                            }
                                        </p>
                                    </div>
                                </form>
                            </CardContent>
                        </>
                    ) : (
                        <CardContent className="py-16 text-center">
                            <div className="w-16 h-16 rounded-full bg-sage-light flex items-center justify-center mx-auto mb-6">
                                <CheckCircle className="w-8 h-8 text-sage-dark" />
                            </div>
                            <h3 className="font-[family-name:var(--font-cormorant)] text-2xl text-sage-dark mb-3">
                                Thank You for Your Inquiry!
                            </h3>
                            <p className="text-warm-gray max-w-md mx-auto">
                                Your message has been prepared in WhatsApp.
                                {photos.length > 0 && (
                                    <span className="block mt-2 text-blush font-medium">
                                        Don&apos;t forget to attach your {photos.length} inspiration photo(s)!
                                    </span>
                                )}
                            </p>
                            <Button
                                onClick={() => {
                                    setIsSubmitted(false);
                                    setPhotos([]);
                                    setFormData({
                                        firstName: "",
                                        lastName: "",
                                        email: "",
                                        phone: "",
                                        occasion: "",
                                        eventDate: "",
                                        description: "",
                                        budget: "",
                                        referral: "",
                                    });
                                }}
                                variant="outline"
                                className="mt-6 border-blush text-blush hover:bg-blush-light"
                            >
                                Submit Another Inquiry
                            </Button>
                        </CardContent>
                    )}
                </Card>
            </div>
        </section>
    );
}
