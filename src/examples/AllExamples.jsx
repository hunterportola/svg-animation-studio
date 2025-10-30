import { FadeInExample } from './FadeIn'
import { SlideExamples } from './SlideIn'
import { HoverExamples } from './HoverEffects'
import { StaggerExample } from './StaggerAnimation'
import { ScaleExamples } from './ScaleAnimation'
import { PortolaLogoAnimation, SimplePathExample } from './PathDrawing'

// This component shows all animation examples
// Your sister can see what's possible and reference these in AI prompts

const AllExamples = () => {
  return (
    <div style={{ 
      padding: '20px', 
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f8f9fa'
    }}>
      <h1 style={{ textAlign: 'center', color: '#333', marginBottom: '40px' }}>
        🎨 SVG Animation Examples
      </h1>
      
      <div style={{ 
        backgroundColor: 'white', 
        borderRadius: '10px', 
        padding: '30px', 
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2>✨ Fade In Animation</h2>
        <p>Perfect for making elements appear smoothly</p>
        <FadeInExample />
      </div>

      <div style={{ 
        backgroundColor: 'white', 
        borderRadius: '10px', 
        padding: '30px', 
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2>➡️ Slide In Animations</h2>
        <p>Elements slide in from different directions</p>
        <SlideExamples />
      </div>

      <div style={{ 
        backgroundColor: 'white', 
        borderRadius: '10px', 
        padding: '30px', 
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2>🔄 Scale/Zoom Animations</h2>
        <p>Elements grow, shrink, or pulse</p>
        <ScaleExamples />
      </div>

      <div style={{ 
        backgroundColor: 'white', 
        borderRadius: '10px', 
        padding: '30px', 
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2>🎯 Hover Effects</h2>
        <p>Try hovering over these elements!</p>
        <HoverExamples />
      </div>

      <div style={{ 
        backgroundColor: 'white', 
        borderRadius: '10px', 
        padding: '30px', 
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2>📦 Stagger Animation</h2>
        <p>Multiple elements animate one after another</p>
        <StaggerExample />
      </div>

      <div style={{ 
        backgroundColor: 'white', 
        borderRadius: '10px', 
        padding: '30px', 
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2>✏️ Path Drawing Animation</h2>
        <p>SVG paths draw themselves stroke by stroke</p>
        <div style={{ display: 'flex', gap: '40px', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <h4>Portola Logo</h4>
            <PortolaLogoAnimation />
          </div>
          <SimplePathExample />
        </div>
      </div>

      <div style={{ 
        backgroundColor: '#e8f5e8', 
        borderRadius: '10px', 
        padding: '30px', 
        marginTop: '40px',
        border: '2px solid #4caf50'
      }}>
        <h2>💡 How to Use These Examples</h2>
        <p><strong>When prompting AI in Cursor:</strong></p>
        <ul style={{ lineHeight: '1.6' }}>
          <li>"Make my SVG fade in like the FadeIn example"</li>
          <li>"Add a hover bounce effect like the HoverBounce example"</li>
          <li>"Create a stagger animation for my 4 icons"</li>
          <li>"Make my logo scale in with a spring effect"</li>
          <li>"Create a path drawing animation like the PathDrawing example"</li>
        </ul>
        <p><strong>Always reference the example files in the /src/examples/ folder!</strong></p>
      </div>
    </div>
  )
}

export default AllExamples