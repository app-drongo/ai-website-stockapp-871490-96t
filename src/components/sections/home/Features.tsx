'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BarChart3, Zap, Shield, Smartphone, TrendingUp, Users } from 'lucide-react';

const DEFAULT_FEATURES = {
  sectionTitle: 'Everything You Need to Master Your Inventory',
  sectionSubtitle: 'Powerful features designed to streamline operations and boost profitability',
  features: [
    {
      id: '1',
      icon: 'BarChart3',
      title: 'Real-Time Analytics',
      description:
        'Get instant insights into stock levels, sales trends, and performance metrics with our advanced dashboard.',
      badge: 'Popular',
    },
    {
      id: '2',
      icon: 'Zap',
      title: 'Automated Reordering',
      description:
        'Never run out of stock again with intelligent automation that predicts demand and places orders automatically.',
      badge: 'Smart',
    },
    {
      id: '3',
      icon: 'Shield',
      title: 'Multi-Location Management',
      description:
        'Seamlessly manage inventory across warehouses, stores, and distribution centers from a single platform.',
      badge: 'Enterprise',
    },
    {
      id: '4',
      icon: 'Smartphone',
      title: 'Mobile-First Design',
      description:
        'Access your inventory data anywhere with our responsive mobile app and offline capabilities.',
      badge: 'Mobile',
    },
    {
      id: '5',
      icon: 'TrendingUp',
      title: 'Demand Forecasting',
      description:
        'Leverage AI-powered predictions to optimize stock levels and reduce carrying costs by up to 30%.',
      badge: 'AI-Powered',
    },
    {
      id: '6',
      icon: 'Users',
      title: 'Team Collaboration',
      description:
        'Enable seamless collaboration with role-based permissions and real-time updates across your team.',
      badge: 'Teamwork',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

const iconMap = {
  BarChart3,
  Zap,
  Shield,
  Smartphone,
  TrendingUp,
  Users,
};

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };

  return (
    <section id="features" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="sectionTitle">{config.sectionTitle}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="sectionSubtitle">{config.sectionSubtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.features.map((feature, idx) => {
            const IconComponent = iconMap[feature.icon as keyof typeof iconMap];

            return (
              <Card
                key={feature.id}
                className="bg-card text-card-foreground border-border hover:bg-accent/50 transition-colors duration-300 group"
              >
                <CardContent className="p-8">
                  {/* Icon and Badge */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                      <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                    </Badge>
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold">
                      <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      <span data-editable={`features[${idx}].description`}>
                        {feature.description}
                      </span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-20 text-center">
          <div className="bg-primary/5 border border-border rounded-2xl p-8 sm:p-12">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              Ready to Transform Your Inventory Management?
            </h3>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of businesses already using StockApp to optimize their operations and
              boost profitability.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-4 w-4" />
                <span>Enterprise-grade security</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Zap className="h-4 w-4" />
                <span>5-minute setup</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <TrendingUp className="h-4 w-4" />
                <span>30% cost reduction</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
