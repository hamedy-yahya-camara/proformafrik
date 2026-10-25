import { ScrollView, View } from 'react-native';
import AccompagnementFrance from '../components/AccompagnementFrance';
import APropos from '../components/APropos';
import Atouts from '../components/Atouts';
import Faq from '../components/Faq';
import Footer from '../components/Footer';
import Formations from '../components/Formations';
import Hero from '../components/Hero';
import Parcours from '../components/Parcours';
import { colors } from '../constants/theme';
import { useScroll } from '../context/ScrollContext';

export default function Home() {
  const { scrollRef, registerSection } = useScroll();

  return (
    <ScrollView ref={scrollRef} style={{ flex: 1, backgroundColor: colors.white }}>
      <View onLayout={registerSection('accueil')}>
        <Hero />
      </View>
      <Parcours />
      <Atouts />
      <View onLayout={registerSection('formations')}>
        <Formations />
      </View>
      <View onLayout={registerSection('france')}>
        <AccompagnementFrance />
      </View>
      <View onLayout={registerSection('apropos')}>
        <APropos />
      </View>
      <View onLayout={registerSection('faq')}>
        <Faq />
      </View>
      <View onLayout={registerSection('contact')}>
        <Footer />
      </View>
    </ScrollView>
  );
}