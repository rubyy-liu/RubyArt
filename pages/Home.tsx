
import React from 'react';
import { Artwork } from '../types';
import ArtworkPlate from '../components/ArtworkPlate';

interface Props {
  artworks: Artwork[];
}

const Home: React.FC<Props> = ({ artworks }) => {
  return (
    <div className="px-5 md:px-10 pb-32">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 auto-rows-fr">
        {artworks.map((art, i) => (
          <ArtworkPlate key={art.id} artwork={art} index={i} />
        ))}
      </div>
    </div>
  );
};

export default Home;
