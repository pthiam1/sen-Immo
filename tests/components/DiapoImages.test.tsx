/// <reference types="vitest" />
import React from 'react'
import { render, screen } from '@testing-library/react'
import { DiapoImages } from '../../components/DiapoImages'


describe('DiapoImages', () => {
  it('renders first image with correct alt text', () => {
    render(
      <DiapoImages
        images={["/images_annonces/home1.jpg", "/images_annonces/home2.jpg"]}
        interval={1000}
        alt="Maison"
      />
    )
    expect(screen.getByAltText('Maison 1')).toBeInTheDocument()
  })
})
