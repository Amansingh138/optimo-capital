import * as React from 'react';
import { cn } from '../../lib/utils';

interface SectionProps extends React.HTMLAttributes<HTMLDivElement> {
    fullWidth?: boolean;
}

const Section = React.forwardRef<HTMLDivElement, SectionProps>(
    ({ className, fullWidth, children, ...props }, ref) => {
        return (
            <section
                ref={ref}
                className={cn('py-20 md:py-24 relative overflow-hidden', className)}
                {...props}
            >
                <div className={cn('container mx-auto px-4 md:px-6', fullWidth ? 'max-w-full px-0' : '')}>
                    {children}
                </div>
            </section>
        );
    }
);
Section.displayName = 'Section';

export { Section };
