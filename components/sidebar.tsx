'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Map } from 'lucide-react';

interface MenuItem {
  id: string;
  label: string;
  mapUrl: string;
}

interface MenuSection {
  id: string;
  title: string;
  items: MenuItem[];
}

// Sample data structure - easily extensible
const menuData: MenuSection[] = [
  {
    id: 'section-1',
    title: 'მარნეული',
    items: [
      {
        id: 'map-1',
        label: 'გაზმომარაგება',
        mapUrl: '/marneuli-gazi.jpg',
      },
      {
        id: 'map-2',
        label: 'მელიორაცია',
        mapUrl: '/marneuli-melioracia.jpg',
      },
      {
        id: 'map-3',
        label: 'წყალი',
        mapUrl: '/marneuli-wkali.jpeg',
      },
    ],
  },
  {
    id: 'section-2',
    title: 'ბოლნისი',
    items: [
      {
        id: 'map-4',
        label: 'District B1',
        mapUrl: '/geographic-map-district-b1.jpg',
      },
      {
        id: 'map-5',
        label: 'District B2',
        mapUrl: '/geographic-map-district-b2.jpg',
      },
      {
        id: 'map-6',
        label: 'District B3',
        mapUrl: '/geographic-map-district-b3.jpg',
      },
      {
        id: 'map-7',
        label: 'District B4',
        mapUrl: '/geographic-map-district-b4.jpg',
      },
    ],
  },
  {
    id: 'section-3',
    title: 'გარდაბანი',
    items: [
      {
        id: 'map-8',
        label: 'District C1',
        mapUrl: '/geographic-map-district-c1.jpg',
      },
      {
        id: 'map-9',
        label: 'District C2',
        mapUrl: '/geographic-map-district-c2.jpg',
      },
    ],
  },
  {
    id: 'section-4',
    title: 'თეთრიწყარო',
    items: [
      {
        id: 'map-10',
        label: 'თეთრიწყარო - გუდარეხი',
        mapUrl: '/tetriwkaro/tetriwkaro-gudarekhi.jpg',
      },
      {
        id: 'map-11',
        label: 'თეთრიწყარო - სამების მთა',
        mapUrl: '/tetriwkaro/tetriwkaro-samebisgza.jpg',
      },
      {
        id: 'map-13',
        label: 'გუდარეხი - გუდარეხის მონასტერი',
        mapUrl: '/tetriwkaro/gudarekhi-monasteri.jpg',
      },
      {
        id: 'map-14',
        label: 'ასურეთი - კაბენი',
        mapUrl: '/tetriwkaro/asureti-kabeni.jpg',
      },
      {
        id: 'map-15',
        label: 'თეთრიწყარო - სამშვიდეს ციხე',
        mapUrl: '/tetriwkaro/tetriwkaro-samsvhildecixe.jpg',
      },
      {
        id: 'map-16',
        label: 'სამშვილდეს ციხე - პირღებულის მონასტერი',
        mapUrl: '/tetriwkaro/samshvilde-pirghebuli.jpg',
      },
    ],
  },
  {
    id: 'section-5',
    title: 'წალკა',
    items: [
      {
        id: 'map-17',
        label: 'District D1',
        mapUrl: '/geographic-map-district-d1.jpg',
      },
      {
        id: 'map-18',
        label: 'District D2',
        mapUrl: '/geographic-map-district-d2.jpg',
      },
      {
        id: 'map-19',
        label: 'District D3',
        mapUrl: '/geographic-map-district-d3.jpg',
      },
    ],
  },
  {
    id: 'section-6',
    title: 'რუსთავი',
    items: [
      {
        id: 'map-20',
        label: 'District D1',
        mapUrl: '/geographic-map-district-d1.jpg',
      },
      {
        id: 'map-21',
        label: 'District D2',
        mapUrl: '/geographic-map-district-d2.jpg',
      },
      {
        id: 'map-22',
        label: 'District D3',
        mapUrl: '/geographic-map-district-d3.jpg',
      },
    ],
  },
  {
    id: 'section-7',
    title: 'დმანისი',
    items: [
      {
        id: 'map-23',
        label: 'District D1',
        mapUrl: '/geographic-map-district-d1.jpg',
      },
      {
        id: 'map-24',
        label: 'District D2',
        mapUrl: '/geographic-map-district-d2.jpg',
      },
      {
        id: 'map-25',
        label: 'District D3',
        mapUrl: '/geographic-map-district-d3.jpg',
      },
    ],
  },
  {
    id: 'section-8',
    title: 'მიმდინარე პროექტები',
    items: [
      {
        id: 'map-26',
        label: 'ცხრილი',
        mapUrl: '/mimdinare-cxrili.jpg',
      },
      {
        id: 'map-27',
        label: 'რუკა',
        mapUrl: '/mimdinare-ruka.jpg',
      },
      {
        id: 'map-28',
        label: 'District D3',
        mapUrl: '/geographic-map-district-d3.jpg',
      },
    ],
  },
];

interface SidebarProps {
  onMapSelect: (mapUrl: string) => void;
}

export default function Sidebar({ onMapSelect }: SidebarProps) {
  return (
    <aside className="w-80 border-r border-border bg-sidebar flex flex-col">
      <div className="p-6 border-b border-sidebar-border">
        <h1 className="text-xl font-semibold text-sidebar-foreground">
          Kvemo Kartli Maps
        </h1>
        <p className="text-sm text-sidebar-foreground/60s mt-1">
          აირჩიე რეგიონი რუკის სანახავად
        </p>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4">
          <Accordion type="single" collapsible className="space-y-2">
            {menuData.map((section) => (
              <AccordionItem
                key={section.id}
                value={section.id}
                className="border-none"
              >
                <AccordionTrigger className="px-4 py-3 rounded-lg hover:bg-sidebar-accent text-sidebar-foreground hover:no-underline">
                  <span className="font-medium">{section.title}</span>
                </AccordionTrigger>
                <AccordionContent className="pb-2 pt-1">
                  <div className="space-y-1 ml-2">
                    {section.items.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => onMapSelect(item.mapUrl)}
                        className="w-full text-left px-4 py-2 rounded-md text-sm text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors flex items-center gap-2"
                      >
                        <Map className="w-4 h-4 flex-shrink-0" />
                        <span>{item.label}</span>
                      </button>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </ScrollArea>
    </aside>
  );
}
