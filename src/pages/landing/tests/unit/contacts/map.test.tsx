import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';

import { ContactMap } from '../../../ui/contacts/map';

describe('ContactMap', () => {
  it('should render map container', () => {
    render(<ContactMap />);

    const map = screen.getByTitle('Башавтостекло на Яндекс Картах');

    expect(map).toBeInTheDocument();
    expect(map).toHaveAttribute('src', expect.stringContaining('yandex.ru/map-widget'));
    expect(map).toHaveAttribute('loading', 'lazy');
  });

  it('should include company coordinates in map URL', () => {
    render(<ContactMap />);

    expect(screen.getByTitle('Башавтостекло на Яндекс Картах')).toHaveAttribute(
      'src',
      expect.stringContaining('56.101349259825504%2C54.8229753078355'),
    );
  });

  it('should render "Открыть в Яндекс Картах" link', () => {
    render(<ContactMap />);

    const link = screen.getByRole('link', { name: 'Открыть в Яндекс Картах' });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', expect.stringContaining('yandex.ru/maps'));
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('should render a 2GIS link with company coordinates', () => {
    render(<ContactMap />);

    const link = screen.getByRole('link', { name: 'Открыть в 2ГИС' });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute(
      'href',
      'https://2gis.ru/ufa/geo/56.101349259825504,54.8229753078355',
    );
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('should render address badge', () => {
    render(<ContactMap />);

    expect(screen.getByText('точка: Донского 50а')).toBeInTheDocument();
  });
});
