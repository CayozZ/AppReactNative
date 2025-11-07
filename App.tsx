import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  ScrollView, 
  Linking, 
  ImageSourcePropType,
  StyleProp,
  TextStyle
} from 'react-native';

// Cores Personalizadas
const COLORS = {
  BACKGROUND_DARK: '#000000',
  SECTION_BACKGROUND: '#1A1A1A', // Cinza escuro para caixas de seção
  TEXT_LIGHT: '#DDDDDD',
  TEXT_HIGHLIGHT: '#FFFFFF',
  // ROXO - Cor de destaque (links e negrito)
  PURPLE_ACCENT: '#9370DB', 
};


// ----------------------------------------------------------------------
// DADOS DO CURRÍCULO (ATUALIZADOS)
// ----------------------------------------------------------------------
const profile = {
  name: "Cayo Luiz Pinto Da Silva",
  title: "Desenvolvedor Front-End & Designer",
  // Caminho da foto: verifique se é 'foto.jpg' na pasta 'assets'
  imageSource: require('./assets/foto.jpg') as ImageSourcePropType, 
  
  about: "Estudante de Análise e Desenvolvimento de Sistemas no SENAC-PE, com foco em desenvolvimento **Front-end e Design UX/UI**. Tenho experiência em HTML, CSS, JavaScript e design de interfaces, criando soluções visuais intuitivas e centradas no usuário. Busco unir criatividade e funcionalidade para entregar projetos com boa usabilidade.",
  
  formacao: "2024-2027 (Atual) | Graduação em **Análise e Desenvolvimento de Sistemas** - Faculdade Senac - PE.",
  
  experiencia: 
    "**Projeto acadêmico 'Pooint' | SENAC-PE (2024.2):** Desenvolvimento de um aplicativo para centralizar e divulgar eventos infantis, esportivos e de estudos, com foco em usabilidade, design intuitivo e organização de informações. Fui o **designer** da interface, com autorização da equipe. \n\n" +
    "**Projeto acadêmico para a Empresa Arco-mix | SENAC-PE (2025.1):** Desenvolvimento de um sistema de controle de acesso com cadastro prévio de visitantes, crachás digitais, notificações automáticas e adequação à LGPD. Atuei como **designer líder**, responsável pelo design de interface e experiência do usuário no Figma, em colaboração com a equipe de desenvolvimento.",
  
  habilidades: "Trabalho em Equipe • Comunicação assertiva • Resolução de problemas difíceis • Facilidade em aprender • Conhecimento Básico (**HTML5, CSS3 & JavaScript**) • Progredindo pelo Rocketseat & Udemy • Conhecimento Intermediário/Avançado (**Figma, Canva**) • Ler e Escrever: Avançado, Falar: Intermediário (**Inglês**).",
  
  contato: {
    email: "cayoproti@gmail.com", 
    linkedin: "https://www.linkedin.com/in/cayo-luiz-4524a2236", 
    github: "https://github.com/CayozZ" 
  }
};


// ----------------------------------------------------------------------
// COMPONENTE AUXILIAR PARA NEGRITO
// ----------------------------------------------------------------------
interface RichTextProps {
  text: string;
  style: StyleProp<TextStyle>;
}

const RichText: React.FC<RichTextProps> = ({ text, style }) => {
  // Regex para encontrar o texto entre ** ** (usado para negrito)
  const parts = text.split(/(\*\*.*?\*\*)/g).filter(Boolean); 
  
  return (
    <Text style={style}>
      {parts.map((part: string, index: number) => { 
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <Text key={index} style={styles.boldText}>
              {part.replace(/\*\*/g, '')}
            </Text>
          );
        }
        return part;
      })}
    </Text>
  );
};


// ----------------------------------------------------------------------
// FUNÇÃO DE CONTATO
// ----------------------------------------------------------------------
const handleLinkPress = (url: string) => { 
  Linking.openURL(url).catch(err => console.error("Não foi possível abrir o link", err));
};


// ----------------------------------------------------------------------
// COMPONENTE PRINCIPAL
// ----------------------------------------------------------------------
export default function CurriculoApp() {
  
  return (
    <View style={styles.appContainer}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* CABEÇALHO (Foto, Nome e Título) - Fica sempre no topo */}
        <View style={styles.header}>
          <Image 
            source={profile.imageSource}
            style={styles.profileImage} 
          />
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.title}>{profile.title}</Text>
        </View>

        {/* 1. Sobre Mim */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>👨‍💻 SOBRE MIM</Text>
          <RichText text={profile.about} style={styles.sectionText} />
        </View>

        {/* 2. EXPERIÊNCIA ACADÊMICA (Subiu na sequência) */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>💼 EXPERIÊNCIA ACADÊMICA</Text>
          <RichText text={profile.experiencia} style={styles.sectionText} />
        </View>
        
        {/* 3. HABILIDADES (Permaneceu aqui) */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🧠 HABILIDADES</Text>
          <RichText text={profile.habilidades} style={styles.sectionText} />
        </View>

        {/* 4. EDUCAÇÃO (Desceu na sequência) */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎓 EDUCAÇÃO</Text>
          <RichText text={profile.formacao} style={styles.sectionText} />
        </View>

        {/* 5. Contato (Fica sempre no final) */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📧 CONTATO</Text>
          <View style={styles.contactContainer}>
            <Text 
              style={styles.contactLink}
              onPress={() => handleLinkPress(`mailto:${profile.contato.email}`)}
            >
              E-mail
            </Text>
            <Text style={styles.contactSeparator}> | </Text>
            <Text 
              style={styles.contactLink}
              onPress={() => handleLinkPress(profile.contato.linkedin)}
            >
              LinkedIn
            </Text>
            <Text style={styles.contactSeparator}> | </Text>
            <Text 
              style={styles.contactLink}
              onPress={() => handleLinkPress(profile.contato.github)}
            >
              GitHub
            </Text>
          </View>
        </View>

      </ScrollView>
    </View>
  );
}

// ----------------------------------------------------------------------
// ESTILOS (Com o esquema de cores roxo)
// ----------------------------------------------------------------------
const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND_DARK, 
  },
  scrollContent: {
    padding: 20,
    paddingTop: 50, 
    minHeight: '100%', 
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: COLORS.PURPLE_ACCENT, // Borda roxa na foto
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.TEXT_HIGHLIGHT,
    textAlign: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    color: COLORS.TEXT_LIGHT,
    textAlign: 'center',
  },
  section: {
    backgroundColor: COLORS.SECTION_BACKGROUND, // Fundo cinza escuro
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    // Adicionando uma sombra sutil para dar profundidade (Android e iOS)
    shadowColor: COLORS.PURPLE_ACCENT,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, 
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.PURPLE_ACCENT, // Título em roxo
    marginBottom: 10,
    borderBottomWidth: 1, // Linha separadora
    borderBottomColor: COLORS.SECTION_BACKGROUND, 
    paddingBottom: 5,
  },
  sectionText: {
    // Mantendo a fonte padrão, mas com um bom tamanho
    fontSize: 15,
    color: COLORS.TEXT_LIGHT,
    lineHeight: 22,
    marginTop: 5,
    // Adicione margem inferior a cada parágrafo (simulando um novo parágrafo)
    marginBottom: 5, 
  },
  boldText: { 
    fontWeight: 'bold',
    color: COLORS.TEXT_HIGHLIGHT, 
  },
  contactContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 5,
  },
  contactLink: {
    fontSize: 15,
    color: COLORS.PURPLE_ACCENT, // Links em roxo
    textDecorationLine: 'none', 
  },
  contactSeparator: {
    fontSize: 15,
    color: COLORS.TEXT_LIGHT,
    marginHorizontal: 5,
  }
});