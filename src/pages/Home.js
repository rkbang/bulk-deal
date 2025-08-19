import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  TrendingDown, 
  Clock, 
  CheckCircle, 
  Plane, 
  Home as HomeIcon, 
  Smartphone, 
  Gift,
  ArrowRight,
  Star
} from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: Users,
      title: 'Join Groups',
      description: 'Connect with other buyers who want the same products'
    },
    {
      icon: TrendingDown,
      title: 'Get Discounts',
      description: 'Unlock bulk pricing and save up to 40% on purchases'
    },
    {
      icon: Clock,
      title: 'Wait for Critical Mass',
      description: 'Once the group reaches the target size, everyone gets the deal'
    },
    {
      icon: CheckCircle,
      title: 'Complete Purchase',
      description: 'Secure checkout and individual fulfillment for each buyer'
    }
  ];

  const categories = [
    {
      icon: Plane,
      title: 'Flight Tickets',
      description: 'Group bookings for domestic and international flights',
      savings: 'Save 15-30%',
      color: 'bg-blue-500'
    },
    {
      icon: HomeIcon,
      title: 'Home Appliances',
      description: 'Bulk discounts on furniture, electronics, and decor',
      savings: 'Save 20-40%',
      color: 'bg-green-500'
    },
    {
      icon: Smartphone,
      title: 'Electronics',
      description: 'Smartphones, laptops, and gadgets at wholesale prices',
      savings: 'Save 25-45%',
      color: 'bg-purple-500'
    },
    {
      icon: Gift,
      title: 'Gift Cards',
      description: 'Bulk gift cards for corporate and personal use',
      savings: 'Save 10-20%',
      color: 'bg-orange-500'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Small Business Owner',
      content: 'BulkDeal helped us save over $2,000 on office equipment by joining a group purchase.',
      rating: 5
    },
    {
      name: 'Mike Chen',
      role: 'Travel Enthusiast',
      content: 'Got 30% off our family vacation flights through group booking. Amazing platform!',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      role: 'Event Planner',
      content: 'Perfect for sourcing bulk materials for events. The savings are incredible.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Buy Together,
              <span className="block text-secondary-300">Save Together</span>
            </h1>
            <p className="text-xl md:text-2xl text-primary-100 mb-8 max-w-3xl mx-auto">
              Join forces with other buyers to unlock bulk discounts. From flight tickets to electronics, 
              get the best prices by purchasing as a group.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
                Start Saving Today
              </Link>
              <Link to="#how-it-works" className="btn-secondary border-white text-white hover:bg-white hover:text-primary-600">
                How It Works
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How BulkDeal Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our simple 4-step process makes group buying easy and profitable for everyone
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Popular Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Start saving on the products and services you need most
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <div key={index} className="card hover:shadow-xl transition-shadow duration-300 cursor-pointer">
                <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center mb-4`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{category.title}</h3>
                <p className="text-gray-600 mb-4">{category.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-secondary-600 font-semibold">{category.savings}</span>
                  <ArrowRight className="w-5 h-5 text-primary-600" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Users Say
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Join thousands of satisfied customers who are already saving money
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">"{testimonial.content}"</p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Saving?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join BulkDeal today and discover how group buying can transform your purchasing power
          </p>
          <Link to="/register" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
            Create Free Account
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home; 