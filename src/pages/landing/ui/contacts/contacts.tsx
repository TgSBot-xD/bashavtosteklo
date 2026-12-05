'use client';

import React, { Suspense } from 'react';

import { ContactForm } from './contact-form';
import { ContactMap } from './map';
import { SkeletonMapContacts } from './skeleton-map';
import { contactInfoData } from 'pages/landing/config/contact-data';

import { Divider } from 'shared/ui';

export function Contacts() {
  return (
    <section
      id="contacts"
      data-testid="contacts"
      className="flex w-full flex-col gap-4 px-4 lg:max-w-4xl lg:px-0 xl:max-w-5xl 2xl:max-w-7xl"
    >
      <div className="flex w-max flex-col gap-2">
        <h2 className="text-foreground text-2xl font-bold">Контакты и запись</h2>
        <Divider />
      </div>

      <div className="flex w-full flex-col gap-4 shadow-2xl/20 md:grid md:grid-cols-2">
        <div className="bg-card flex flex-col rounded-lg p-4 shadow-2xl">
          <dl>{renderContactInfo()}</dl>
          <ContactForm />
        </div>
        <Suspense fallback={<SkeletonMapContacts />}>
          <ContactMap />
        </Suspense>
      </div>
    </section>
  );
}

export function renderContactInfo() {
  return contactInfoData.map(({ id, title, description, href }) => {
    return (
      <div key={id} className="flex flex-col p-2">
        <dt className="text-sm font-bold">{title}</dt>
        <dd className="text-foreground/70 text-sm">
          {href ? (
            <a className="hover:text-primary underline-offset-4 hover:underline" href={href}>
              {description}
            </a>
          ) : (
            description
          )}
        </dd>
      </div>
    );
  });
}
