import Card from '../ui/Card';
import Input from '../ui/Input';
import Button from '../ui/Button';
import DollarIcon from '../icons/DollarIcon';
import CreditCardIcon from '../icons/CreditCardIcon';

interface PaymentCardProps {
  className?: string;
}

export default function PaymentCard({ className = '' }: PaymentCardProps) {
  return (
    <Card className={className}>
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 bg-blue-600 rounded-full text-white">
            <DollarIcon className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 mb-1">STEP 4 OF 4</p>
            <h2 className="text-lg font-semibold text-gray-900">Payment Details</h2>
          </div>
        </div>
        
        {/* Progress line */}
        <div className="w-full h-0.5 bg-blue-600 rounded-full"></div>
        
        <div className="flex flex-col gap-6">
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-4">CARD DETAILS</h3>
            
            {/* Cardholder Name with value */}
            <div className="mb-4">
              <div className="bg-gray-50 rounded-lg p-3 border">
                <p className="text-sm font-medium text-gray-900">Alex Parkinson</p>
              </div>
            </div>
            
            {/* Card Number with icon and value */}
            <div className="mb-4">
              <div className="bg-gray-50 rounded-lg p-3 border flex items-center gap-3">
                <CreditCardIcon className="w-5 h-5 text-blue-600" />
                <p className="text-sm font-medium text-gray-900">4858 3445 1</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="bg-gray-50 rounded-lg p-3 border">
                  <p className="text-xs text-gray-500 mb-1">Expiry</p>
                  <p className="text-sm font-medium text-gray-400">MM/YY</p>
                </div>
              </div>
              <div>
                <div className="bg-gray-50 rounded-lg p-3 border">
                  <p className="text-xs text-gray-500 mb-1">CVV</p>
                  <p className="text-sm font-medium text-gray-400">***</p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-4">BILLING ADDRESS</h3>
            
            <div className="mb-4">
              <div className="bg-gray-50 rounded-lg p-3 border">
                <p className="text-xs text-gray-500 mb-1">Street Address</p>
                <p className="text-sm font-medium text-gray-400">Enter address</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="bg-gray-50 rounded-lg p-3 border">
                  <p className="text-xs text-gray-500 mb-1">City</p>
                  <p className="text-sm font-medium text-gray-400">Enter city</p>
                </div>
              </div>
              <div>
                <div className="bg-gray-50 rounded-lg p-3 border">
                  <p className="text-xs text-gray-500 mb-1">State</p>
                  <p className="text-sm font-medium text-gray-400">Enter state</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex gap-3 pt-4">
          <Button variant="outline" className="flex-1">
            ← Previous
          </Button>
          <Button className="flex-1">
            Next →
          </Button>
        </div>
      </div>
    </Card>
  );
}