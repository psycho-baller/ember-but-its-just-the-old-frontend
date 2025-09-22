import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/sonner";
import FloatingBlobs from "@/components/landing/FloatingBlobs";
import { useIsMobile } from "@/hooks/use-mobile";

const CallEmber = () => {
  const isMobile = useIsMobile();
  const phoneNumber = "+1(123)456-7890";

  const handleCallClick = () => {
    if (isMobile) {
      // On mobile, open dialer app
      window.location.href = `tel:${phoneNumber}`;
    } else {
      // On desktop, copy to clipboard and show toast
      navigator.clipboard.writeText(phoneNumber).then(() => {
        toast.success("Phone number copied to clipboard!");
      }).catch(() => {
        toast.error("Failed to copy phone number");
      });
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-background">
      <FloatingBlobs />
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        <h1 className="text-4xl md:text-6xl font-bold text-center mb-8 text-foreground">
          Ready to call Ember?
        </h1>
        
        <Button
          onClick={handleCallClick}
          size="lg"
          className="text-lg px-8 py-4 font-semibold"
        >
          Call {phoneNumber}
        </Button>
      </div>
    </div>
  );
};

export default CallEmber;