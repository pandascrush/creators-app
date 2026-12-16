import { CaretDown, Image, Lightning, Lock, PaperPlaneTilt, Play, PushPin, SealCheck, Sparkle, VideoCamera } from '@phosphor-icons/react';

// Mini creator website shown inside the 3g preview. Generated from the Figma layer tree
// (exact sizes); accent colour and font are driven by the Customize panel via CSS variables.
export default function SitePreview({ accent = '#592EFF', font = 'Geist', url = 'creators.app/aanya', name = 'Maya Chen' }) {
  const fam = font === 'Geist' ? 'var(--font-sans)' : `'${font}', var(--font-sans)`;
  return (
    <div className="site-preview" style={{ '--site-accent': accent, '--site-font': fam }}>
      <div data-figma="Browser Chrome" style={{position: "relative", width: "800px", height: "763px", borderRadius: "16px", background: "var(--surface-raised)", border: "1px solid var(--border-default)", boxSizing: "border-box", boxShadow: "0px 8px 24px 0px rgba(0, 0, 0, 0.08)", overflow: "hidden"}}>
        <div data-figma="Chrome Bar" style={{position: "absolute", top: 0, left: 0, width: "800px", height: "44px", display: "flex", flexDirection: "row", gap: "8px", alignItems: "center", padding: "0 0 0 16px", background: "var(--surface-base)", overflow: "hidden"}}>
          <div data-figma="Ellipse" style={{width: "8px", height: "8px", borderRadius: "50%", background: "#D1D1D1", flexShrink: 0}} />
          <div data-figma="Ellipse" style={{width: "8px", height: "8px", borderRadius: "50%", background: "#D1D1D1", flexShrink: 0}} />
          <div data-figma="Ellipse" style={{width: "8px", height: "8px", borderRadius: "50%", background: "#D1D1D1", flexShrink: 0}} />
          <div data-figma="Frame" style={{display: "flex", flexDirection: "row", alignItems: "center", padding: "5px 12px 5px 12px", borderRadius: "999px", background: "var(--surface-raised)"}}>
            <p data-figma="creators.app/aanya" style={{whiteSpace: "nowrap", color: "var(--text-tertiary)", fontFamily: "'Inter', var(--font-sans)", fontWeight: 400, fontSize: "12px", lineHeight: "normal", margin: 0}}>{url}</p>
          </div>
        </div>
        <div data-figma="Site Content" style={{position: "absolute", top: "44px", left: 0, width: "800px", height: "719px", background: "#FFFFFF", overflow: "hidden"}}>
        </div>
        <div data-figma="1a — Creator Website Home (Desktop)" className="site-scroll" style={{position: "absolute", top: "44px", left: 0, width: "800px", height: "719px", background: "#FFFFFF", overflowX: "hidden", overflowY: "auto"}}>
          <div data-figma="Header · Sticky" style={{position: "absolute", top: 0, left: 0, width: "791px", height: "39.55px", overflow: "hidden"}}>
            <p data-figma="Home" style={{position: "absolute", top: "13.18px", left: "21.97px", whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "8.79px", lineHeight: "normal", margin: 0}}>Home</p>
            <div data-figma="Rectangle" style={{position: "absolute", top: "26.37px", left: "21.97px", width: "24.72px", height: "1.1px", background: "#353241"}} />
            <p data-figma="Exclusive" style={{position: "absolute", top: "13.18px", left: "64.27px", whiteSpace: "nowrap", color: "#5F5F69", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "8.79px", lineHeight: "normal", margin: 0}}>Exclusive</p>
            <div data-figma="Btn · Share" style={{position: "absolute", top: "9.89px", left: "749.25px", width: "19.77px", height: "19.77px", borderRadius: "9.89px", background: "var(--action-secondary)", overflow: "hidden"}}>
              <PaperPlaneTilt size={8} color="var(--icon-primary)" style={{position: "absolute", top: "5.49px", left: "5.49px", flexShrink: 0}} />
            </div>
            <div data-figma="Button" style={{position: "absolute", top: "8.79px", left: "695.42px", height: "27.18px", display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center", padding: "4.39px 13.18px 4.39px 13.18px", borderRadius: "4.39px", background: "var(--action-primary)"}}>
              <p data-figma="Button" style={{whiteSpace: "nowrap", color: "var(--text-inverse)", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "8.79px", lineHeight: "13.18px", margin: 0}}>Join</p>
            </div>
            <p data-figma="Log In" style={{position: "absolute", top: "17.58px", left: "656.97px", whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "8.79px", lineHeight: "normal", margin: 0}}>Log In</p>
          </div>
          <div data-figma="Frame 14" style={{position: "absolute", top: "39.55px", left: "43.94px", width: "702.56px", height: "1847.31px", overflow: "hidden"}}>
            <div data-figma="Frame 17" style={{position: "absolute", top: "16.48px", left: 0, width: "210.93px", height: "492.73px", display: "flex", flexDirection: "column", gap: "13.73px", padding: "10.99px 0 10.99px 0", overflow: "hidden"}}>
              <div data-figma="Column 1 · Profile (Hero, CTA, Highlights)" style={{width: "210.93px", flexShrink: 0, height: "341.67px", borderRadius: "13.18px 13.18px 8.79px 8.79px", background: "var(--surface-base)", overflow: "hidden", position: "relative"}}>
                <div data-figma="Hero Image · Creator Upload" style={{position: "absolute", top: 0, left: 0, width: "210.93px", height: "219.72px", borderRadius: "13.18px", background: "var(--image-placeholder)", overflow: "hidden"}}>
                  <div data-figma="Rectangle" style={{position: "absolute", top: "112.61px", left: 0, width: "210.38px", height: "190.06px", background: "linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), linear-gradient(rgba(0, 0, 0, 0), rgba(0, 0, 0, 0))"}} />
                </div>
                <div data-figma="Frame 4" style={{position: "absolute", top: "190.61px", left: "12.08px", width: "186.76px", display: "flex", flexDirection: "column", gap: "8.24px", alignItems: "center"}}>
                  <div data-figma="Frame 3" style={{width: "78px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "3.3px"}}>
                    <div data-figma="Frame 2" style={{width: "59.32px", flexShrink: 0, height: "59.32px", display: "flex", flexDirection: "row", gap: "5.49px", alignItems: "center", padding: "3.3px 3.3px 3.3px 3.3px", borderRadius: "29.66px", border: "1.65px solid var(--accent-primary)", boxSizing: "border-box"}} />
                    <div data-figma="Frame 1" style={{alignSelf: "stretch", display: "flex", flexDirection: "row", gap: "3.3px", alignItems: "center"}}>
                      <p data-figma="Maya Chen" style={{flex: "1 1 0", minWidth: 0, color: "#353241", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "12.08px", lineHeight: "normal", margin: 0}}>{name}</p>
                      <SealCheck size={10} color="var(--icon-primary)" style={{flexShrink: 0}} />
                    </div>
                  </div>
                  <p data-figma="Yoga teacher & wellness coach · slow living advocate. Sh" style={{width: "186.76px", flexShrink: 0, fontFamily: "var(--site-font)", fontWeight: 400, fontSize: "7.69px", lineHeight: "normal", textAlign: "center", margin: 0}}>Yoga teacher & wellness coach · slow living advocate. Sharing what’s helping me build a life that feels good, one mindful step at a time see more</p>
                  <div data-figma="Frame 5" style={{alignSelf: "stretch", display: "flex", flexDirection: "row", gap: "2.2px", alignItems: "center"}}>
                    <div data-figma="Frame 16" style={{flex: "1 1 0", minWidth: 0, height: "26.37px", flexShrink: 0, display: "flex", flexDirection: "row", gap: "5.49px", alignItems: "center", overflow: "hidden"}}>
                      <div data-figma="Button" style={{width: "90.64px", flexShrink: 0, height: "27.18px", display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center", padding: "4.39px 13.18px 4.39px 13.18px", borderRadius: "4.39px", background: "var(--action-primary)"}}>
                        <p data-figma="Button" style={{whiteSpace: "nowrap", color: "var(--text-inverse)", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "8.79px", lineHeight: "13.18px", margin: 0}}>Send Enquiry</p>
                      </div>
                      <div data-figma="Btn · Connect (Secondary + Icon)" style={{width: "90.64px", flexShrink: 0, height: "26.37px", borderRadius: "6.59px", background: "var(--surface-raised)", border: "0.55px solid var(--border-default)", boxSizing: "border-box", overflow: "hidden", position: "relative"}}>
                        <div data-figma="Frame 15" style={{position: "absolute", top: "7.14px", left: "22.52px", display: "flex", flexDirection: "row", gap: "2.75px", alignItems: "center"}}>
                          <p data-figma="Connect" style={{whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "8.79px", lineHeight: "normal", margin: 0}}>Connect</p>
                          <CaretDown size={7} color="var(--icon-primary)" style={{flexShrink: 0}} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div data-figma="Frame 13" style={{alignSelf: "stretch", display: "flex", flexDirection: "column", gap: "9.89px", padding: "6.59px 6.59px 6.59px 6.59px", borderRadius: "8.79px", background: "var(--surface-base)"}}>
                <p data-figma="Highlights" style={{whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "9.89px", lineHeight: "normal", margin: 0}}>Highlights</p>
                <div data-figma="Frame 12" style={{alignSelf: "stretch", display: "flex", flexDirection: "row", gap: "4.39px", alignItems: "center"}}>
                  <div data-figma="Frame 6" style={{width: "32.96px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "3.3px", alignItems: "center"}}>
                    <div data-figma="Btn · Share" style={{width: "32.96px", flexShrink: 0, height: "32.96px", borderRadius: "6.59px", backgroundImage: "repeating-conic-gradient(#E4E4E4 0% 25%, #F4F4F4 0% 50%)", backgroundSize: "12px 12px"}} />
                    <p data-figma="Yoga" style={{whiteSpace: "nowrap", width: "32.96px", flexShrink: 0, color: "#5F5F69", fontFamily: "var(--site-font)", fontWeight: 500, fontSize: "5.49px", lineHeight: "normal", textAlign: "center", margin: 0}}>Yoga</p>
                  </div>
                  <div data-figma="Frame 7" style={{width: "32.96px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "3.3px", alignItems: "center"}}>
                    <div data-figma="Btn · Share" style={{width: "32.96px", flexShrink: 0, height: "32.96px", borderRadius: "6.59px", backgroundImage: "repeating-conic-gradient(#E4E4E4 0% 25%, #F4F4F4 0% 50%)", backgroundSize: "12px 12px"}} />
                    <p data-figma="Recipes" style={{whiteSpace: "nowrap", width: "32.96px", flexShrink: 0, color: "#5F5F69", fontFamily: "var(--site-font)", fontWeight: 500, fontSize: "5.49px", lineHeight: "normal", textAlign: "center", margin: 0}}>Recipes</p>
                  </div>
                  <div data-figma="Frame 8" style={{width: "32.96px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "3.3px", alignItems: "center"}}>
                    <div data-figma="Btn · Share" style={{width: "32.96px", flexShrink: 0, height: "32.96px", borderRadius: "6.59px", backgroundImage: "repeating-conic-gradient(#E4E4E4 0% 25%, #F4F4F4 0% 50%)", backgroundSize: "12px 12px"}} />
                    <p data-figma="Studio" style={{whiteSpace: "nowrap", width: "32.96px", flexShrink: 0, color: "#5F5F69", fontFamily: "var(--site-font)", fontWeight: 500, fontSize: "5.49px", lineHeight: "normal", textAlign: "center", margin: 0}}>Studio</p>
                  </div>
                  <div data-figma="Frame 9" style={{width: "32.96px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "3.3px", alignItems: "center"}}>
                    <div data-figma="Btn · Share" style={{width: "32.96px", flexShrink: 0, height: "32.96px", borderRadius: "6.59px", backgroundImage: "repeating-conic-gradient(#E4E4E4 0% 25%, #F4F4F4 0% 50%)", backgroundSize: "12px 12px"}} />
                    <p data-figma="Q&A" style={{whiteSpace: "nowrap", width: "32.96px", flexShrink: 0, color: "#5F5F69", fontFamily: "var(--site-font)", fontWeight: 500, fontSize: "5.49px", lineHeight: "normal", textAlign: "center", margin: 0}}>Q&A</p>
                  </div>
                  <div data-figma="Frame 10" style={{width: "32.96px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "3.3px", alignItems: "center"}}>
                    <div data-figma="Btn · Share" style={{width: "32.96px", flexShrink: 0, height: "32.96px", borderRadius: "6.59px", backgroundImage: "repeating-conic-gradient(#E4E4E4 0% 25%, #F4F4F4 0% 50%)", backgroundSize: "12px 12px"}} />
                    <p data-figma="Travel" style={{whiteSpace: "nowrap", width: "32.96px", flexShrink: 0, color: "#5F5F69", fontFamily: "var(--site-font)", fontWeight: 500, fontSize: "5.49px", lineHeight: "normal", textAlign: "center", margin: 0}}>Travel</p>
                  </div>
                  <div data-figma="Frame 11" style={{width: "32.96px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "3.3px", alignItems: "center"}}>
                    <div data-figma="Btn · Share" style={{width: "32.96px", flexShrink: 0, height: "32.96px", borderRadius: "6.59px", backgroundImage: "repeating-conic-gradient(#E4E4E4 0% 25%, #F4F4F4 0% 50%)", backgroundSize: "12px 12px"}} />
                    <p data-figma="Tips" style={{whiteSpace: "nowrap", width: "32.96px", flexShrink: 0, color: "#5F5F69", fontFamily: "var(--site-font)", fontWeight: 500, fontSize: "5.49px", lineHeight: "normal", textAlign: "center", margin: 0}}>Tips</p>
                  </div>
                </div>
              </div>
            </div>
            <div data-figma="Column 2 · Posts Feed" style={{position: "absolute", top: "16.48px", left: "223.57px", width: "302.12px", display: "flex", flexDirection: "column", gap: "7.69px", padding: "10.99px 0 0 0"}}>
              <div data-figma="Content Filter Row" style={{display: "flex", flexDirection: "row", gap: "5.49px", alignItems: "center"}}>
                <div data-figma="Frame" style={{width: "27.47px", flexShrink: 0, height: "20.87px", display: "flex", flexDirection: "row", alignItems: "center", padding: "4.94px 8.79px 4.94px 8.79px", borderRadius: "9.89px", background: "#353241", overflow: "hidden", justifyContent: "center"}}>
                  <p data-figma="All" style={{whiteSpace: "nowrap", color: "#FFFFFF", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "7.69px", lineHeight: "normal", margin: 0}}>All</p>
                </div>
                <div data-figma="Frame" style={{width: "71.96px", flexShrink: 0, height: "20.87px", display: "flex", flexDirection: "row", alignItems: "center", padding: "4.94px 8.79px 4.94px 8.79px", borderRadius: "9.89px", background: "#FFFFFF", border: "0.55px solid var(--border-default)", boxSizing: "border-box", overflow: "hidden"}}>
                  <p data-figma="Members Only" style={{whiteSpace: "nowrap", color: "#5F5F69", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "7.69px", lineHeight: "normal", margin: 0}}>Members Only</p>
                </div>
                <div data-figma="Frame" style={{width: "41.75px", flexShrink: 0, height: "20.87px", display: "flex", flexDirection: "row", alignItems: "center", padding: "4.94px 8.79px 4.94px 8.79px", borderRadius: "9.89px", background: "#FFFFFF", border: "0.55px solid var(--border-default)", boxSizing: "border-box", overflow: "hidden", justifyContent: "center"}}>
                  <p data-figma="Public" style={{whiteSpace: "nowrap", color: "#5F5F69", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "7.69px", lineHeight: "normal", margin: 0}}>Public</p>
                </div>
              </div>
              <div data-figma="Frame" style={{width: "65.92px", flexShrink: 0, height: "13.18px", overflow: "hidden", position: "relative"}}>
                <p data-figma="Recent" style={{position: "absolute", top: 0, left: 0, whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "8.24px", lineHeight: "normal", margin: 0}}>Recent</p>
              </div>
              <div data-figma="Post · Carousel · Public" style={{alignSelf: "stretch", height: "226.86px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "6.59px", overflow: "hidden"}}>
                <div data-figma="Frame" style={{width: "302.12px", flexShrink: 0, height: "10.99px", overflow: "hidden", position: "relative"}}>
                  <p data-figma="1h ago" style={{position: "absolute", top: "1.1px", left: "37.9px", whiteSpace: "nowrap", color: "#6C6C77", fontFamily: "var(--site-font)", fontWeight: 400, fontSize: "7.14px", lineHeight: "normal", margin: 0}}>1h ago</p>
                  <div data-figma="Frame 18" style={{position: "absolute", top: "0.55px", left: 0, display: "flex", flexDirection: "row", gap: "2.75px", alignItems: "center"}}>
                    <PushPin size={7} color="var(--icon-primary)" style={{flexShrink: 0}} />
                    <p data-figma="Pinned" style={{whiteSpace: "nowrap", color: "#6C6C77", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "7.14px", lineHeight: "normal", margin: 0}}>Pinned</p>
                  </div>
                </div>
                <div data-figma="Multi-Image Grid · 7 images" style={{width: "302.12px", flexShrink: 0, height: "186.76px", borderRadius: "8.79px", background: "#FFFFFF", overflow: "hidden", position: "relative"}}>
                  <div data-figma="Frame" style={{position: "absolute", top: 0, left: 0, width: "175.23px", height: "186.76px", background: "#D0CECB", overflow: "hidden"}}>
                    <Image size={13} color="var(--icon-primary)" style={{position: "absolute", top: "86.79px", left: "81.02px", flexShrink: 0}} />
                  </div>
                  <div data-figma="Frame" style={{position: "absolute", top: 0, left: "176.88px", width: "62.07px", height: "92.83px", background: "#D0CECB", overflow: "hidden"}}>
                    <Image size={11} color="var(--icon-primary)" style={{position: "absolute", top: "40.83px", left: "25.45px", flexShrink: 0}} />
                  </div>
                  <div data-figma="Frame" style={{position: "absolute", top: 0, left: "240.6px", width: "62.07px", height: "92.83px", background: "#D0CECB", overflow: "hidden"}}>
                    <Image size={11} color="var(--icon-primary)" style={{position: "absolute", top: "40.83px", left: "25.45px", flexShrink: 0}} />
                  </div>
                  <div data-figma="Frame" style={{position: "absolute", top: "94.48px", left: "176.88px", width: "62.07px", height: "92.83px", background: "#D0CECB", overflow: "hidden"}}>
                    <Image size={11} color="var(--icon-primary)" style={{position: "absolute", top: "40.83px", left: "25.45px", flexShrink: 0}} />
                  </div>
                  <div data-figma="Frame" style={{position: "absolute", top: "94.48px", left: "240.6px", width: "62.07px", height: "92.83px", background: "#D0CECB", overflow: "hidden"}}>
                    <Image size={11} color="var(--icon-primary)" style={{position: "absolute", top: "40.83px", left: "25.45px", flexShrink: 0}} />
                    <div data-figma="Rectangle" style={{position: "absolute", top: 0, left: 0, width: "62.07px", height: "92.83px", background: "rgba(0, 0, 0, 0.6)"}} />
                    <p data-figma="+3" style={{position: "absolute", top: "37.9px", left: "23.07px", whiteSpace: "nowrap", color: "#FFFFFF", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "13.18px", lineHeight: "normal", margin: 0}}>+3</p>
                  </div>
                </div>
                <p data-figma="Sunday market haul + what’s in my studio bag this week" style={{whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 500, fontSize: "8.79px", lineHeight: "normal", margin: 0}}>Sunday market haul + what’s in my studio bag this week</p>
              </div>
              <div data-figma="Rectangle" style={{width: "302.12px", flexShrink: 0, height: "0.55px", background: "#F0EEEB"}} />
              <div data-figma="Post · Text · Public" style={{width: "302.12px", flexShrink: 0, height: "67.02px", overflow: "hidden", position: "relative"}}>
                <div data-figma="Frame" style={{position: "absolute", top: 0, left: 0, width: "302.12px", height: "10.99px", overflow: "hidden"}}>
                  <p data-figma="2h ago" style={{position: "absolute", top: "1.1px", left: 0, whiteSpace: "nowrap", color: "#6C6C77", fontFamily: "var(--site-font)", fontWeight: 400, fontSize: "7.14px", lineHeight: "normal", margin: 0}}>2h ago</p>
                </div>
                <p data-figma="Three things I wish someone told me before my first year" style={{position: "absolute", top: "15.38px", left: 0, width: "302.12px", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 500, fontSize: "8.79px", lineHeight: "normal", margin: 0}}>Three things I wish someone told me before my first year of teaching yoga: your body will not look like your students’ bodies, rest is a practice not a reward, and the...</p>
                <p data-figma="see more" style={{position: "absolute", top: "53.28px", left: 0, whiteSpace: "nowrap", color: "#18171D", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "7.14px", lineHeight: "normal", margin: 0}}>see more</p>
              </div>
              <div data-figma="Rectangle" style={{width: "302.12px", flexShrink: 0, height: "0.55px", background: "#F0EEEB"}} />
              <div data-figma="Post · Photo · Public" style={{width: "302.12px", flexShrink: 0, height: "226.86px", overflow: "hidden", position: "relative"}}>
                <div data-figma="Frame" style={{position: "absolute", top: 0, left: 0, width: "302.12px", height: "10.99px", overflow: "hidden"}}>
                  <p data-figma="5h ago" style={{position: "absolute", top: "1.1px", left: 0, whiteSpace: "nowrap", color: "#6C6C77", fontFamily: "var(--site-font)", fontWeight: 400, fontSize: "7.14px", lineHeight: "normal", margin: 0}}>5h ago</p>
                </div>
                <div data-figma="Multi-Image Grid · 3 images" style={{position: "absolute", top: "15.38px", left: 0, width: "302.12px", height: "186.76px", borderRadius: "8.79px", background: "#FFFFFF", overflow: "hidden"}}>
                  <div data-figma="Frame" style={{position: "absolute", top: 0, left: 0, width: "175.23px", height: "186.76px", background: "#D0CECB", overflow: "hidden"}}>
                    <Image size={13} color="var(--icon-primary)" style={{position: "absolute", top: "86.79px", left: "81.02px", flexShrink: 0}} />
                  </div>
                  <div data-figma="Frame" style={{position: "absolute", top: 0, left: "176.88px", width: "125.24px", height: "92.83px", background: "#D0CECB", overflow: "hidden"}}>
                    <Image size={13} color="var(--icon-primary)" style={{position: "absolute", top: "39.82px", left: "56.03px", flexShrink: 0}} />
                  </div>
                  <div data-figma="Frame" style={{position: "absolute", top: "94.48px", left: "176.88px", width: "125.24px", height: "92.28px", background: "#D0CECB", overflow: "hidden"}}>
                    <Image size={13} color="var(--icon-primary)" style={{position: "absolute", top: "39.55px", left: "56.03px", flexShrink: 0}} />
                  </div>
                </div>
                <p data-figma="Studio shoot" style={{position: "absolute", top: "210.93px", left: 0, whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 500, fontSize: "8.79px", lineHeight: "normal", margin: 0}}>Studio shoot</p>
              </div>
              <div data-figma="Rectangle" style={{width: "302.12px", flexShrink: 0, height: "0.55px", background: "#F0EEEB"}} />
              <div data-figma="Post · VideoPortrait · Public" style={{width: "302.12px", flexShrink: 0, height: "281.79px", overflow: "hidden", position: "relative"}}>
                <div data-figma="Frame" style={{position: "absolute", top: 0, left: 0, width: "302.12px", height: "10.99px", overflow: "hidden"}}>
                  <p data-figma="18h ago" style={{position: "absolute", top: "1.1px", left: 0, whiteSpace: "nowrap", color: "#6C6C77", fontFamily: "var(--site-font)", fontWeight: 400, fontSize: "7.14px", lineHeight: "normal", margin: 0}}>18h ago</p>
                </div>
                <div data-figma="Reel Media Row · centered, height-capped" style={{position: "absolute", top: "15.38px", left: 0, width: "302.12px", height: "241.69px", overflow: "hidden"}}>
                  <div data-figma="Reel Media · 9:16 (uncropped, height-capped)" style={{position: "absolute", top: 0, left: "82.95px", width: "136.23px", height: "241.69px", borderRadius: "8.79px", background: "#242429", overflow: "hidden"}}>
                    <VideoCamera size={14} color="#666673" style={{position: "absolute", top: "113.71px", left: "60.97px", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "106.57px", left: "53.83px", width: "28.56px", height: "28.56px", borderRadius: "50%", background: "rgba(255, 255, 255, 0.92)", flexShrink: 0}} />
                    <Play size={9} color="var(--icon-primary)" style={{position: "absolute", top: "115.9px", left: "65.37px", flexShrink: 0}} />
                    <div data-figma="Frame" style={{position: "absolute", top: "221.92px", left: "104.37px", display: "flex", flexDirection: "row", alignItems: "center", padding: "2.2px 4.94px 2.2px 4.94px", borderRadius: "3.85px", background: "rgba(0, 0, 0, 0.55)"}}>
                      <p data-figma="0:48" style={{whiteSpace: "nowrap", color: "#FFFFFF", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "6.59px", lineHeight: "normal", margin: 0}}>0:48</p>
                    </div>
                  </div>
                </div>
                <p data-figma="Quick tip: reset your breath before a hard set" style={{position: "absolute", top: "265.86px", left: 0, whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 500, fontSize: "8.79px", lineHeight: "normal", margin: 0}}>Quick tip: reset your breath before a hard set</p>
              </div>
              <div data-figma="Rectangle" style={{width: "302.12px", flexShrink: 0, height: "0.55px", background: "#F0EEEB"}} />
              <div data-figma="Post · Text · Public" style={{width: "302.12px", flexShrink: 0, height: "31.31px", overflow: "hidden", position: "relative"}}>
                <div data-figma="Frame" style={{position: "absolute", top: 0, left: 0, width: "302.12px", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                  <p data-figma="20h ago" style={{whiteSpace: "nowrap", color: "#6C6C77", fontFamily: "var(--site-font)", fontWeight: 400, fontSize: "7.14px", lineHeight: "normal", margin: 0}}>20h ago</p>
                  <div data-figma="Frame" style={{display: "flex", flexDirection: "row", alignItems: "center", padding: "2.2px 4.94px 2.2px 4.94px", borderRadius: "3.85px", background: "#E6ECFF"}}>
                    <p data-figma="New Post" style={{whiteSpace: "nowrap", color: "#3753CA", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "6.04px", lineHeight: "normal", margin: 0}}>New Post</p>
                  </div>
                </div>
                <p data-figma="“Zone 2 cardio this week — who’s in?”" style={{position: "absolute", top: "15.38px", left: 0, whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 500, fontSize: "8.79px", lineHeight: "normal", margin: 0}}>“Zone 2 cardio this week — who’s in?”</p>
              </div>
              <div data-figma="Rectangle" style={{width: "302.12px", flexShrink: 0, height: "0.55px", background: "#F0EEEB"}} />
              <div data-figma="Post · VideoLandscape · PPV" style={{width: "302.12px", flexShrink: 0, height: "209.83px", overflow: "hidden", position: "relative"}}>
                <div data-figma="Frame" style={{position: "absolute", top: 0, left: 0, width: "302.12px", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                  <p data-figma="2 days ago" style={{whiteSpace: "nowrap", color: "#6C6C77", fontFamily: "var(--site-font)", fontWeight: 400, fontSize: "7.14px", lineHeight: "normal", margin: 0}}>2 days ago</p>
                  <div data-figma="Frame" style={{display: "flex", flexDirection: "row", gap: "2.2px", alignItems: "center", padding: "2.2px 4.94px 2.2px 4.94px", borderRadius: "3.85px", background: "#FCE9E9"}}>
                    <Lock size={6} color="#9C2227" style={{flexShrink: 0}} />
                    <p data-figma="PPV" style={{whiteSpace: "nowrap", color: "#9C2227", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "6.04px", lineHeight: "normal", margin: 0}}>PPV</p>
                  </div>
                </div>
                <div data-figma="Video Media · 16:9" style={{position: "absolute", top: "15.38px", left: 0, width: "302.12px", height: "169.74px", borderRadius: "8.79px", background: "#242429", overflow: "hidden"}}>
                  <VideoCamera size={16} color="#666673" style={{position: "absolute", top: "76.63px", left: "142.82px", flexShrink: 0}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: 0, left: 0, width: "302.12px", height: "169.74px", background: "rgba(0, 0, 0, 0.42)"}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "114.65px", left: "88.96px", width: "1.29px", height: "1.29px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "25.25px", left: "244.77px", width: "2.37px", height: "2.37px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "82.33px", left: "246.47px", width: "1.05px", height: "1.05px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "29.71px", left: "225.13px", width: "1.73px", height: "1.73px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "37.16px", left: "5.89px", width: "1.07px", height: "1.07px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "154.08px", left: "134.15px", width: "1.87px", height: "1.87px", borderRadius: "50%", background: "rgba(255, 255, 255, 0.43)", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "52.01px", left: "110.41px", width: "1.76px", height: "1.76px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "48.5px", left: "124.85px", width: "1.06px", height: "1.06px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "62.67px", left: "288.74px", width: "1.83px", height: "1.83px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "27.31px", left: "70.16px", width: "1.52px", height: "1.52px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "72.89px", left: "25.56px", width: "2.45px", height: "2.45px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "158.12px", left: "134.33px", width: "1.04px", height: "1.04px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "137.96px", left: "129.5px", width: "1.13px", height: "1.13px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "125.44px", left: "34.4px", width: "2.11px", height: "2.11px", borderRadius: "50%", background: "rgba(255, 217, 140, 0.64)", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "116.82px", left: "296.01px", width: "1.31px", height: "1.31px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "60.37px", left: "12.41px", width: "2.38px", height: "2.38px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "51.82px", left: "176.04px", width: "1.81px", height: "1.81px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "122.3px", left: "198.21px", width: "1.11px", height: "1.11px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "146.35px", left: "45.08px", width: "2.12px", height: "2.12px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "33.58px", left: "175.2px", width: "1.68px", height: "1.68px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "19.39px", left: "165.78px", width: "2.24px", height: "2.24px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "73.55px", left: "252.03px", width: "2.14px", height: "2.14px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "84.84px", left: "56.73px", width: "1.88px", height: "1.88px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "159.52px", left: "225.57px", width: "1.53px", height: "1.53px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "23.81px", left: "58.55px", width: "0.91px", height: "1px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "52.14px", left: "146.66px", width: "0.88px", height: "1px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "51.28px", left: "100.28px", width: "2.42px", height: "2.42px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "10.6px", left: "88.96px", width: "1.87px", height: "1.87px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "116.17px", left: "168.06px", width: "2.12px", height: "2.12px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "45.92px", left: "116.75px", width: "1.75px", height: "1.75px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "48.44px", left: "68.83px", width: "1.87px", height: "1.87px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "124.1px", left: "147.55px", width: "2.43px", height: "2.43px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "157.04px", left: "299.61px", width: "1.3px", height: "1.3px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "151.9px", left: "23.04px", width: "1.04px", height: "1.04px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "90.28px", left: "110.05px", width: "1.97px", height: "1.97px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "61.82px", left: "72.18px", width: "1.22px", height: "1.22px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "165.59px", left: "277.32px", width: "1.17px", height: "1.17px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "27.95px", left: "80.26px", width: "0.86px", height: "1px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "110.96px", left: "61.2px", width: "1.64px", height: "1.64px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "103.32px", left: "254.01px", width: "2.4px", height: "2.4px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "119.41px", left: "82.83px", width: "0.9px", height: "1px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "151.07px", left: "292.26px", width: "1.04px", height: "1.04px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "149.53px", left: "281.87px", width: "1.56px", height: "1.56px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "41.32px", left: "142.65px", width: "2.21px", height: "2.21px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "26.35px", left: "187.86px", width: "1.22px", height: "1.22px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "147.64px", left: "82.76px", width: "2.09px", height: "2.09px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "145.75px", left: "286px", width: "1.64px", height: "1.64px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "88.07px", left: "74.31px", width: "2.32px", height: "2.32px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "114.1px", left: "284.68px", width: "0.83px", height: "1px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "110.01px", left: "236.92px", width: "0.97px", height: "1px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "14.81px", left: "278.27px", width: "1.16px", height: "1.16px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "60.14px", left: "8.51px", width: "1.22px", height: "1.22px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "114.79px", left: "19.15px", width: "2px", height: "2px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "155.92px", left: "222.07px", width: "1.19px", height: "1.19px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "1.38px", left: "183.05px", width: "1.74px", height: "1.74px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "8.04px", left: "260.39px", width: "1.56px", height: "1.56px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "20.45px", left: "232.3px", width: "0.9px", height: "1px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "120.35px", left: "232.4px", width: "0.88px", height: "1px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "138.97px", left: "83.49px", width: "1.43px", height: "1.43px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "127.31px", left: "32.31px", width: "2.07px", height: "2.07px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "92.86px", left: "179.4px", width: "2.08px", height: "2.08px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "17px", left: "114.48px", width: "1.76px", height: "1.76px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "155.24px", left: "249.7px", width: "1.54px", height: "1.54px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "103.03px", left: "51.61px", width: "2.17px", height: "2.17px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "161.58px", left: "78.3px", width: "1.03px", height: "1.03px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "117.27px", left: "7.14px", width: "1.1px", height: "1.1px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "164.92px", left: "173.64px", width: "1.3px", height: "1.3px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "80.75px", left: "300.42px", width: "1.02px", height: "1.02px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "27.01px", left: "231.92px", width: "0.88px", height: "1px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "122.99px", left: "269.8px", width: "1.25px", height: "1.25px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "125.42px", left: "203.44px", width: "1.89px", height: "1.89px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "67.49px", left: "45.97px", width: "1.03px", height: "1.03px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "159.32px", left: "64.17px", width: "2.16px", height: "2.16px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "141.95px", left: "114.88px", width: "2.11px", height: "2.11px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "83.84px", left: "76.73px", width: "1.68px", height: "1.68px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "122.38px", left: "184.41px", width: "0.87px", height: "1px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "144.54px", left: "59.17px", width: "1.82px", height: "1.82px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "90.92px", left: "48.52px", width: "1.31px", height: "1.31px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "22.63px", left: "52.35px", width: "2.45px", height: "2.45px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "147.06px", left: "61.18px", width: "1.16px", height: "1.16px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "101.86px", left: "286.52px", width: "1.72px", height: "1.72px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "44.54px", left: "295.49px", width: "2.11px", height: "2.11px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "161.95px", left: "145.59px", width: "1.92px", height: "1.92px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "131.55px", left: "215.38px", width: "1.39px", height: "1.39px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "33.52px", left: "37.93px", width: "1.63px", height: "1.63px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "37.49px", left: "37.79px", width: "0.94px", height: "1px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "24.94px", left: "159.56px", width: "2.12px", height: "2.12px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "3.32px", left: "205.21px", width: "1.15px", height: "1.15px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "122.17px", left: "62.53px", width: "1.64px", height: "1.64px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "132.48px", left: "145.1px", width: "2.38px", height: "2.38px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "135.49px", left: "220.3px", width: "2.45px", height: "2.45px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "94.98px", left: "245.87px", width: "0.88px", height: "1px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "132.8px", left: "196.74px", width: "2.31px", height: "2.31px", borderRadius: "50%", background: "rgba(255, 255, 255, 0.51)", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "109.35px", left: "110.75px", width: "2.37px", height: "2.37px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "136.23px", left: "9.92px", width: "2.08px", height: "2.08px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "39.73px", left: "39.49px", width: "2.06px", height: "2.06px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "106.83px", left: "201.16px", width: "1.05px", height: "1.05px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "93.94px", left: "282.66px", width: "2.08px", height: "2.08px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "34.63px", left: "298.42px", width: "1.76px", height: "1.76px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "139.83px", left: "214.49px", width: "1.92px", height: "1.92px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "149.99px", left: "188.65px", width: "1.03px", height: "1.03px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "131.88px", left: "97.81px", width: "1.55px", height: "1.55px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "56.48px", left: "177.74px", width: "1.83px", height: "1.83px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "147.66px", left: "50.91px", width: "2.36px", height: "2.36px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "9.13px", left: "63.27px", width: "1.56px", height: "1.56px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "38.17px", left: "115.55px", width: "0.91px", height: "1px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "104.96px", left: "197.14px", width: "1.26px", height: "1.26px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "16.76px", left: "219.78px", width: "1.94px", height: "1.94px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "98.87px", left: "52.11px", width: "0.95px", height: "1px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "32.84px", left: "49.99px", width: "1.16px", height: "1.16px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "0.72px", left: "293.05px", width: "1.17px", height: "1.17px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "83.6px", left: "13.04px", width: "2.08px", height: "2.08px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "114.09px", left: "235.67px", width: "2.2px", height: "2.2px", borderRadius: "50%", background: "rgba(255, 255, 255, 0.3)", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "143.53px", left: "5.59px", width: "1.03px", height: "1.03px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "8.1px", left: "23.55px", width: "1.15px", height: "1.15px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "27.78px", left: "179.81px", width: "1.22px", height: "1.22px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "121.47px", left: "285.41px", width: "1.67px", height: "1.67px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "53.37px", left: "108.41px", width: "1.59px", height: "1.59px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "122.65px", left: "205.76px", width: "1.66px", height: "1.66px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "118.31px", left: "255.84px", width: "1.57px", height: "1.57px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{position: "absolute", top: "65.46px", left: "292.49px", width: "1.89px", height: "1.89px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                  <Lock size={13} color="#FFFFFF" style={{position: "absolute", top: "62.9px", left: "144.47px", flexShrink: 0}} />
                  <div data-figma="Frame" style={{position: "absolute", top: "82.67px", left: "118.92px", display: "flex", flexDirection: "row", gap: "3.3px", alignItems: "center", padding: "5.49px 8.79px 5.49px 8.79px", borderRadius: "5.49px", background: "#FFFFFF"}}>
                    <p data-figma="Unlock · ₹99" style={{whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "7.69px", lineHeight: "normal", margin: 0}}>Unlock · ₹99</p>
                  </div>
                  <div data-figma="Frame" style={{position: "absolute", top: "147.76px", left: "268.06px", display: "flex", flexDirection: "row", alignItems: "center", padding: "2.2px 4.94px 2.2px 4.94px", borderRadius: "3.85px", background: "rgba(0, 0, 0, 0.55)"}}>
                    <p data-figma="0:32" style={{whiteSpace: "nowrap", color: "#FFFFFF", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "6.59px", lineHeight: "normal", margin: 0}}>0:32</p>
                  </div>
                  <div data-figma="Frame" style={{position: "absolute", top: "8.79px", left: "8.79px", display: "flex", flexDirection: "row", alignItems: "center", padding: "2.2px 4.94px 2.2px 4.94px", borderRadius: "3.85px", background: "rgba(0, 0, 0, 0.55)"}}>
                    <p data-figma="16:9" style={{whiteSpace: "nowrap", color: "#FFFFFF", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "6.59px", lineHeight: "normal", margin: 0}}>16:9</p>
                  </div>
                </div>
                <p data-figma="Full studio walkthrough + gear list (members bonus cut)" style={{position: "absolute", top: "193.9px", left: 0, whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 500, fontSize: "8.79px", lineHeight: "normal", margin: 0}}>Full studio walkthrough + gear list (members bonus cut)</p>
              </div>
              <div data-figma="Rectangle" style={{width: "302.12px", flexShrink: 0, height: "0.55px", background: "#F0EEEB"}} />
              <div data-figma="Post · Poll · Public" style={{width: "302.12px", flexShrink: 0, height: "89.54px", overflow: "hidden", position: "relative"}}>
                <div data-figma="Frame" style={{position: "absolute", top: 0, left: 0, width: "302.12px", height: "10.99px", overflow: "hidden"}}>
                  <p data-figma="2d ago" style={{position: "absolute", top: "1.1px", left: 0, whiteSpace: "nowrap", color: "#6C6C77", fontFamily: "var(--site-font)", fontWeight: 400, fontSize: "7.14px", lineHeight: "normal", margin: 0}}>2d ago</p>
                </div>
                <div data-figma="Frame" style={{position: "absolute", top: "15.38px", left: 0, width: "302.12px", height: "21.97px", borderRadius: "5.49px", background: "#F0EEEB", overflow: "hidden"}}>
                  <div data-figma="Rectangle" style={{position: "absolute", top: 0, left: 0, width: "197.53px", height: "21.97px", borderRadius: "5.49px", background: "rgba(89, 46, 255, 0.14)"}} />
                  <p data-figma="HIIT" style={{position: "absolute", top: "6.04px", left: "7.69px", whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 500, fontSize: "7.69px", lineHeight: "normal", margin: 0}}>HIIT</p>
                  <p data-figma="62%" style={{position: "absolute", top: "6.04px", left: "282.89px", whiteSpace: "nowrap", color: "#5F5F69", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "7.14px", lineHeight: "normal", margin: 0}}>62%</p>
                </div>
                <div data-figma="Frame" style={{position: "absolute", top: "42.85px", left: 0, width: "302.12px", height: "21.97px", borderRadius: "5.49px", background: "#F0EEEB", overflow: "hidden"}}>
                  <div data-figma="Rectangle" style={{position: "absolute", top: 0, left: 0, width: "121.07px", height: "21.97px", borderRadius: "5.49px", background: "rgba(89, 46, 255, 0.14)"}} />
                  <p data-figma="Yoga Flow" style={{position: "absolute", top: "6.04px", left: "7.69px", whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 500, fontSize: "7.69px", lineHeight: "normal", margin: 0}}>Yoga Flow</p>
                  <p data-figma="38%" style={{position: "absolute", top: "6.04px", left: "281.79px", whiteSpace: "nowrap", color: "#5F5F69", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "7.14px", lineHeight: "normal", margin: 0}}>38%</p>
                </div>
                <p data-figma="Which workout style should I cover next week?" style={{position: "absolute", top: "73.61px", left: 0, whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 500, fontSize: "8.79px", lineHeight: "normal", margin: 0}}>Which workout style should I cover next week?</p>
              </div>
              <div data-figma="Rectangle" style={{width: "302.12px", flexShrink: 0, height: "0.55px", background: "#F0EEEB"}} />
              <div data-figma="Post · Photo · Members" style={{width: "302.12px", flexShrink: 0, height: "226.86px", overflow: "hidden", position: "relative"}}>
                <div data-figma="Frame" style={{position: "absolute", top: 0, left: 0, width: "302.12px", display: "flex", flexDirection: "row", gap: "220.82px", alignItems: "center"}}>
                  <p data-figma="4 days ago" style={{whiteSpace: "nowrap", color: "#6C6C77", fontFamily: "var(--site-font)", fontWeight: 400, fontSize: "7.14px", lineHeight: "normal", margin: 0}}>4 days ago</p>
                  <div data-figma="Frame" style={{display: "flex", flexDirection: "row", gap: "2.2px", alignItems: "center", padding: "2.2px 4.94px 2.2px 4.94px", borderRadius: "3.85px", background: "#FCF2E0"}}>
                    <p data-figma="Members" style={{whiteSpace: "nowrap", color: "#8A5B0A", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "6.04px", lineHeight: "normal", margin: 0}}>Members</p>
                  </div>
                </div>
                <div data-figma="Multi-Image Grid · 5 images · Locked" style={{position: "absolute", top: "15.38px", left: 0, width: "302.12px", height: "186.76px", borderRadius: "8.79px", background: "#FFFFFF", overflow: "hidden"}}>
                  <div data-figma="Frame" style={{position: "absolute", top: 0, left: 0, width: "175.23px", height: "186.76px", background: "#D0CECB", overflow: "hidden"}}>
                    <Image size={13} color="var(--icon-primary)" style={{position: "absolute", top: "86.79px", left: "81.02px", flexShrink: 0}} />
                    <div data-figma="Rectangle" style={{position: "absolute", top: 0, left: 0, width: "175.23px", height: "186.76px", background: "rgba(0, 0, 0, 0.42)"}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "16.52px", left: "114.5px", width: "2.01px", height: "2.01px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "176.18px", left: "113.08px", width: "1.86px", height: "1.86px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "34.49px", left: "6.12px", width: "1.74px", height: "1.74px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "105.31px", left: "114.98px", width: "2.31px", height: "2.31px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "157.42px", left: "81.63px", width: "1.63px", height: "1.63px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "32.47px", left: "98px", width: "1.9px", height: "1.9px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "40.31px", left: "4.82px", width: "0.87px", height: "1px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "173.23px", left: "59px", width: "2.44px", height: "2.44px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "9.51px", left: "88.31px", width: "2.06px", height: "2.06px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "20.5px", left: "144.95px", width: "1.11px", height: "1.11px", borderRadius: "50%", background: "rgba(255, 255, 255, 0.38)", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "56.59px", left: "60.79px", width: "1.15px", height: "1.15px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "165.47px", left: "164.6px", width: "2.35px", height: "2.35px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "62.05px", left: "28.27px", width: "1.54px", height: "1.54px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "5.33px", left: "100.41px", width: "1.18px", height: "1.18px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "147.7px", left: "169.68px", width: "1.26px", height: "1.26px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "179.68px", left: "17.62px", width: "2.28px", height: "2.28px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "36.16px", left: "18.79px", width: "1.02px", height: "1.02px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "153.49px", left: "114.68px", width: "2.23px", height: "2.23px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "20.46px", left: "127.12px", width: "1.83px", height: "1.83px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "163.31px", left: "4.38px", width: "2.46px", height: "2.46px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "16.11px", left: "16.99px", width: "2.09px", height: "2.09px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "153.06px", left: "24.23px", width: "1.97px", height: "1.97px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "34.36px", left: "71.36px", width: "2.34px", height: "2.34px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "120px", left: "63.49px", width: "1px", height: "1px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "39.02px", left: "70.54px", width: "1.19px", height: "1.19px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "32.93px", left: "61.06px", width: "2.44px", height: "2.44px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "109.02px", left: "94.22px", width: "2.37px", height: "2.37px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "63.06px", left: "106.62px", width: "1.28px", height: "1.28px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "175.57px", left: "161.9px", width: "1.26px", height: "1.26px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "1.19px", left: "125.74px", width: "1.4px", height: "1.4px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "55.44px", left: "146.25px", width: "2.37px", height: "2.37px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "105.76px", left: "39.4px", width: "2.23px", height: "2.23px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "180.58px", left: "170.69px", width: "1.52px", height: "1.52px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "32.59px", left: "32.69px", width: "1.3px", height: "1.3px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "26.18px", left: "56.78px", width: "2.18px", height: "2.18px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "107.58px", left: "70.7px", width: "1.23px", height: "1.23px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "8.98px", left: "125.41px", width: "1.52px", height: "1.52px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "136.53px", left: "54.81px", width: "1.26px", height: "1.26px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "166.88px", left: "13.44px", width: "2.31px", height: "2.31px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "0.42px", left: "92.33px", width: "1.5px", height: "1.5px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "81.44px", left: "47.31px", width: "1.26px", height: "1.26px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "6.09px", left: "13.9px", width: "1.6px", height: "1.6px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "22.32px", left: "121.64px", width: "1.38px", height: "1.38px", borderRadius: "50%", background: "rgba(255, 217, 140, 0.59)", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "61.64px", left: "48.77px", width: "2.3px", height: "2.3px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "8.85px", left: "86.61px", width: "0.89px", height: "1px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "90.17px", left: "53.93px", width: "1.31px", height: "1.31px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "93.64px", left: "74.59px", width: "1.23px", height: "1.23px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "5.96px", left: "71.25px", width: "1.96px", height: "1.96px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "33.92px", left: "77.52px", width: "1.41px", height: "1.41px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "6.32px", left: "138.17px", width: "1.49px", height: "1.49px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "12.98px", left: "157.38px", width: "1.65px", height: "1.65px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "54.4px", left: "33.05px", width: "1.83px", height: "1.83px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "1.04px", left: "80.77px", width: "1.56px", height: "1.56px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "45.25px", left: "11.53px", width: "1.75px", height: "1.75px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "167.7px", left: "109.28px", width: "1.06px", height: "1.06px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "93.07px", left: "90.55px", width: "1.58px", height: "1.58px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "117.8px", left: "168.33px", width: "2.39px", height: "2.39px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "17.27px", left: "146.4px", width: "0.88px", height: "1px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "112.6px", left: "8.29px", width: "1.69px", height: "1.69px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "62.16px", left: "123.36px", width: "2.07px", height: "2.07px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "175.54px", left: "158.28px", width: "1.43px", height: "1.43px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "75.06px", left: "22.05px", width: "2.02px", height: "2.02px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "78.18px", left: "63.66px", width: "0.93px", height: "1px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "101.89px", left: "160.79px", width: "1.2px", height: "1.2px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "181.92px", left: "146.89px", width: "1.07px", height: "1.07px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "179.73px", left: "2.73px", width: "2.38px", height: "2.38px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "181.47px", left: "166.78px", width: "1.97px", height: "1.97px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "75.98px", left: "48.33px", width: "2.27px", height: "2.27px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "15.2px", left: "129.73px", width: "1.64px", height: "1.64px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "60.77px", left: "19.03px", width: "2.23px", height: "2.23px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "144.89px", left: "89.62px", width: "2.45px", height: "2.45px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "152.51px", left: "111.34px", width: "2.13px", height: "2.13px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "124.5px", left: "77.82px", width: "2.12px", height: "2.12px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "34.39px", left: "111.81px", width: "1.76px", height: "1.76px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "53.45px", left: "136.03px", width: "2.34px", height: "2.34px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "18.55px", left: "11.21px", width: "1.78px", height: "1.78px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "128.31px", left: "128.25px", width: "1.98px", height: "1.98px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Frame" style={{position: "absolute", top: "82.95px", left: "49.99px", display: "flex", flexDirection: "row", gap: "3.3px", alignItems: "center", padding: "5.49px 8.79px 5.49px 8.79px", borderRadius: "5.49px", background: "#FFFFFF"}}>
                      <Lock size={7} color="#353241" style={{flexShrink: 0}} />
                      <p data-figma="Unlock · ₹99" style={{whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "7.69px", lineHeight: "normal", margin: 0}}>Unlock · ₹99</p>
                    </div>
                  </div>
                  <div data-figma="Frame" style={{position: "absolute", top: 0, left: "176.88px", width: "62.07px", height: "92.83px", background: "#D0CECB", overflow: "hidden"}}>
                    <Image size={11} color="var(--icon-primary)" style={{position: "absolute", top: "40.83px", left: "25.45px", flexShrink: 0}} />
                    <div data-figma="Rectangle" style={{position: "absolute", top: 0, left: 0, width: "62.07px", height: "92.83px", background: "rgba(0, 0, 0, 0.42)"}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "3.23px", left: "52.56px", width: "2.08px", height: "2.08px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "84.94px", left: "27.38px", width: "1.97px", height: "1.97px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "81.34px", left: "8.9px", width: "1.05px", height: "1.05px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "13.95px", left: "51.1px", width: "1.16px", height: "1.16px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "16.3px", left: "3.38px", width: "2.43px", height: "2.43px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "34.47px", left: "23.55px", width: "2.35px", height: "2.35px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "52.57px", left: "38.7px", width: "0.94px", height: "1px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "8.18px", left: "31.05px", width: "1.97px", height: "1.97px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "51.44px", left: "11.74px", width: "2.23px", height: "2.23px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "34.55px", left: "20.67px", width: "1.53px", height: "1.53px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "67.62px", left: "54.84px", width: "2.38px", height: "2.38px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "47.89px", left: "37.82px", width: "2.47px", height: "2.47px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "59.84px", left: "2.88px", width: "1.43px", height: "1.43px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "21.41px", left: "20.75px", width: "2.14px", height: "2.14px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  </div>
                  <div data-figma="Frame" style={{position: "absolute", top: 0, left: "240.6px", width: "62.07px", height: "92.83px", background: "#D0CECB", overflow: "hidden"}}>
                    <Image size={11} color="var(--icon-primary)" style={{position: "absolute", top: "40.83px", left: "25.45px", flexShrink: 0}} />
                    <div data-figma="Rectangle" style={{position: "absolute", top: 0, left: 0, width: "62.07px", height: "92.83px", background: "rgba(0, 0, 0, 0.42)"}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "89.05px", left: "5.46px", width: "2.14px", height: "2.14px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "83.21px", left: "15.52px", width: "2.07px", height: "2.07px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "53.23px", left: "15.4px", width: "2.02px", height: "2.02px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "66.87px", left: "0.8px", width: "1.67px", height: "1.67px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "46.56px", left: "38.9px", width: "1.58px", height: "1.58px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "53.74px", left: "13.61px", width: "1.16px", height: "1.16px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "85.15px", left: "14.57px", width: "1px", height: "1px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "21.95px", left: "41.9px", width: "1.5px", height: "1.5px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "7.59px", left: "52.65px", width: "2.4px", height: "2.4px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "58.76px", left: "51.14px", width: "1.94px", height: "1.94px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "17.28px", left: "29.34px", width: "1.96px", height: "1.96px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "14.95px", left: "19.37px", width: "0.94px", height: "1px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "89.18px", left: "56.65px", width: "1.32px", height: "1.32px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "40.51px", left: "7px", width: "1.46px", height: "1.46px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  </div>
                  <div data-figma="Frame" style={{position: "absolute", top: "94.48px", left: "176.88px", width: "62.07px", height: "92.83px", background: "#D0CECB", overflow: "hidden"}}>
                    <Image size={11} color="var(--icon-primary)" style={{position: "absolute", top: "40.83px", left: "25.45px", flexShrink: 0}} />
                    <div data-figma="Rectangle" style={{position: "absolute", top: 0, left: 0, width: "62.07px", height: "92.83px", background: "rgba(0, 0, 0, 0.42)"}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "84.11px", left: "18.32px", width: "2.21px", height: "2.21px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "81.48px", left: "3.71px", width: "2.18px", height: "2.18px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "26.17px", left: "22.3px", width: "1.33px", height: "1.33px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "28.54px", left: "11.22px", width: "2.17px", height: "2.17px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "76px", left: "13.7px", width: "2.38px", height: "2.38px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "72.2px", left: "3.16px", width: "1.61px", height: "1.61px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "25.92px", left: "51.48px", width: "1.07px", height: "1.07px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "35.85px", left: "52.92px", width: "1.02px", height: "1.02px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "55.16px", left: "34.77px", width: "0.92px", height: "1px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "82.74px", left: "21.47px", width: "2.35px", height: "2.35px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "57.77px", left: "3.48px", width: "1.54px", height: "1.54px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "73px", left: "60.97px", width: "1.05px", height: "1.05px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "26.95px", left: "49.74px", width: "1.2px", height: "1.2px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "58.83px", left: "52.78px", width: "2.42px", height: "2.42px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  </div>
                  <div data-figma="Frame" style={{position: "absolute", top: "94.48px", left: "240.6px", width: "62.07px", height: "92.83px", background: "#D0CECB", overflow: "hidden"}}>
                    <Image size={11} color="var(--icon-primary)" style={{position: "absolute", top: "40.83px", left: "25.45px", flexShrink: 0}} />
                    <div data-figma="Rectangle" style={{position: "absolute", top: 0, left: 0, width: "62.07px", height: "92.83px", background: "rgba(0, 0, 0, 0.42)"}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "79.18px", left: "31.16px", width: "2.27px", height: "2.27px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "79.76px", left: "51.73px", width: "2.28px", height: "2.28px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "89.26px", left: "28.56px", width: "2.29px", height: "2.29px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "82.27px", left: "22.07px", width: "1.02px", height: "1.02px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "15.54px", left: "49.4px", width: "1.53px", height: "1.53px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "90.47px", left: "52.89px", width: "2.06px", height: "2.06px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "58.47px", left: "27.39px", width: "1.14px", height: "1.14px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "49px", left: "2.52px", width: "2.2px", height: "2.2px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "10.67px", left: "15.54px", width: "1.09px", height: "1.09px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "16.73px", left: "52.94px", width: "1.12px", height: "1.12px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "6.92px", left: "38.22px", width: "1.12px", height: "1.12px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "39.24px", left: "41.51px", width: "1.17px", height: "1.17px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "56.31px", left: "42.8px", width: "1.09px", height: "1.09px", borderRadius: "50%", background: "#FFD98C", flexShrink: 0}} />
                    <div data-figma="Ellipse" style={{position: "absolute", top: "78.16px", left: "39.46px", width: "1.74px", height: "1.74px", borderRadius: "50%", background: "#FFFFFF", flexShrink: 0}} />
                  </div>
                </div>
                <p data-figma="Behind the scenes prepping for next month’s workshop" style={{position: "absolute", top: "210.93px", left: 0, whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 500, fontSize: "8.79px", lineHeight: "normal", margin: 0}}>Behind the scenes prepping for next month’s workshop</p>
              </div>
              <div data-figma="Rectangle" style={{width: "302.12px", flexShrink: 0, height: "0.55px", background: "#F0EEEB"}} />
              <div data-figma="Post · Audio · Public" style={{width: "302.12px", flexShrink: 0, height: "73.06px", overflow: "hidden", position: "relative"}}>
                <div data-figma="Frame" style={{position: "absolute", top: 0, left: 0, width: "302.12px", height: "10.99px", overflow: "hidden"}}>
                  <p data-figma="4d ago" style={{position: "absolute", top: "1.1px", left: 0, whiteSpace: "nowrap", color: "#6C6C77", fontFamily: "var(--site-font)", fontWeight: 400, fontSize: "7.14px", lineHeight: "normal", margin: 0}}>4d ago</p>
                </div>
                <div data-figma="Frame" style={{position: "absolute", top: "15.38px", left: 0, width: "302.12px", height: "32.96px", borderRadius: "7.69px", background: "#F0EEEB", overflow: "hidden"}}>
                  <div data-figma="Ellipse" style={{position: "absolute", top: "6.04px", left: "6.04px", width: "20.87px", height: "20.87px", borderRadius: "50%", background: "#353241", flexShrink: 0}} />
                  <Play size={7} color="#FFFFFF" style={{position: "absolute", top: "12.63px", left: "12.63px", flexShrink: 0}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "14.83px", left: "35.16px", width: "1.65px", height: "3.3px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "10.94px", left: "39.55px", width: "1.65px", height: "11.08px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "8.88px", left: "43.94px", width: "1.65px", height: "15.2px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "9.62px", left: "48.34px", width: "1.65px", height: "13.73px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "12.81px", left: "52.73px", width: "1.65px", height: "7.34px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "12.71px", left: "57.13px", width: "1.65px", height: "7.53px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "9.56px", left: "61.52px", width: "1.65px", height: "13.83px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "8.9px", left: "65.92px", width: "1.65px", height: "15.17px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "11.02px", left: "70.31px", width: "1.65px", height: "10.92px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "14.73px", left: "74.71px", width: "1.65px", height: "3.5px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "10.86px", left: "79.1px", width: "1.65px", height: "11.24px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "8.86px", left: "83.49px", width: "1.65px", height: "15.24px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "9.67px", left: "87.89px", width: "1.65px", height: "13.62px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "12.9px", left: "92.28px", width: "1.65px", height: "7.15px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "12.62px", left: "96.68px", width: "1.65px", height: "7.72px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "9.52px", left: "101.07px", width: "1.65px", height: "13.93px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "8.91px", left: "105.47px", width: "1.65px", height: "15.13px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "11.1px", left: "109.86px", width: "1.65px", height: "10.77px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "14.63px", left: "114.26px", width: "1.65px", height: "3.7px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "10.79px", left: "118.65px", width: "1.65px", height: "11.39px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "8.85px", left: "123.04px", width: "1.65px", height: "15.27px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "9.72px", left: "127.44px", width: "1.65px", height: "13.52px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "13px", left: "131.83px", width: "1.65px", height: "6.96px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "12.52px", left: "136.23px", width: "1.65px", height: "7.91px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "9.47px", left: "140.62px", width: "1.65px", height: "14.02px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "8.94px", left: "145.02px", width: "1.65px", height: "15.09px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "11.18px", left: "149.41px", width: "1.65px", height: "10.61px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "14.53px", left: "153.81px", width: "1.65px", height: "3.91px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "10.71px", left: "158.2px", width: "1.65px", height: "11.54px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "8.83px", left: "162.59px", width: "1.65px", height: "15.29px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "9.78px", left: "166.99px", width: "1.65px", height: "13.41px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "13.1px", left: "171.38px", width: "1.65px", height: "6.76px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "12.43px", left: "175.78px", width: "1.65px", height: "8.1px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <div data-figma="Rectangle" style={{position: "absolute", top: "9.42px", left: "180.17px", width: "1.65px", height: "14.11px", borderRadius: "0.82px", background: "#6C6C77"}} />
                  <p data-figma="1:12" style={{position: "absolute", top: "12.63px", left: "283.99px", whiteSpace: "nowrap", color: "#5F5F69", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "7.14px", lineHeight: "normal", margin: 0}}>1:12</p>
                </div>
                <p data-figma="Voice note: staying consistent when motivation dips" style={{position: "absolute", top: "57.13px", left: 0, whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 500, fontSize: "8.79px", lineHeight: "normal", margin: 0}}>Voice note: staying consistent when motivation dips</p>
              </div>
              <div data-figma="Rectangle" style={{width: "302.12px", flexShrink: 0, height: "0.55px", background: "#F0EEEB"}} />
              <div data-figma="Post · Photo · Public" style={{width: "302.12px", flexShrink: 0, height: "193.9px", overflow: "hidden", position: "relative"}}>
                <div data-figma="Frame" style={{position: "absolute", top: 0, left: 0, width: "302.12px", height: "10.99px", overflow: "hidden"}}>
                  <p data-figma="6d ago" style={{position: "absolute", top: "1.1px", left: 0, whiteSpace: "nowrap", color: "#6C6C77", fontFamily: "var(--site-font)", fontWeight: 400, fontSize: "7.14px", lineHeight: "normal", margin: 0}}>6d ago</p>
                </div>
                <div data-figma="Frame" style={{position: "absolute", top: "15.38px", left: 0, width: "302.12px", height: "153.81px", borderRadius: "8.79px"}} />
                <p data-figma="Morning routine flatlay" style={{position: "absolute", top: "177.97px", left: 0, whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 500, fontSize: "8.79px", lineHeight: "normal", margin: 0}}>Morning routine flatlay</p>
              </div>
              <div data-figma="Rectangle" style={{width: "302.12px", flexShrink: 0, height: "0.55px", background: "#F0EEEB"}} />
            </div>
            <div data-figma="Column 3 · Announcements Carousel + Subscriptions" style={{position: "absolute", top: "16.48px", left: "538.32px", width: "164.79px", height: "464.16px", overflow: "hidden"}}>
              <div data-figma="Frame 27" style={{position: "absolute", top: 0, left: 0, width: "164.79px", display: "flex", flexDirection: "column", gap: "4.39px"}}>
                <div data-figma="Frame 24" style={{alignSelf: "stretch", display: "flex", flexDirection: "column", gap: "5.49px", padding: "10.99px 0 0 0"}}>
                  <div data-figma="Announcement Banner · Carousel (slide 1/3)" style={{width: "164.79px", flexShrink: 0, height: "153.81px", borderRadius: "13.18px", background: "linear-gradient(#1F192F, #1F192F), linear-gradient(#592EFF, #592EFF)", overflow: "hidden", position: "relative"}}>
                    <div data-figma="Ellipse" style={{position: "absolute", top: "-43.94px", left: "87.89px", width: "120.85px", height: "120.85px", borderRadius: "50%", background: "rgba(255, 255, 255, 0.08)", flexShrink: 0}} />
                    <div data-figma="Frame" style={{position: "absolute", top: "10.99px", left: "10.99px", display: "flex", flexDirection: "row", gap: "3.3px", alignItems: "center", padding: "2.75px 5.49px 2.75px 5.49px", borderRadius: "4.39px", background: "rgba(255, 255, 255, 0.16)"}}>
                      <div data-figma="Ellipse" style={{width: "3.3px", height: "3.3px", borderRadius: "50%", background: "#FF6666", flexShrink: 0}} />
                      <p data-figma="UPCOMING EVENT" style={{whiteSpace: "nowrap", color: "#FFFFFF", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "6.04px", lineHeight: "normal", margin: 0}}>UPCOMING EVENT</p>
                    </div>
                    <p data-figma="Live Q&A: Building a Slow Morning Routine" style={{position: "absolute", top: "83.49px", left: "10.99px", width: "142.82px", color: "#FFFFFF", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "10.99px", lineHeight: "normal", margin: 0}}>Live Q&A: Building a Slow Morning Routine</p>
                    <p data-figma="Sun, Aug 24 · 7:00 PM" style={{position: "absolute", top: "119.75px", left: "10.99px", whiteSpace: "nowrap", color: "rgba(255, 255, 255, 0.75)", fontFamily: "var(--site-font)", fontWeight: 400, fontSize: "7.14px", lineHeight: "normal", margin: 0}}>Sun, Aug 24 · 7:00 PM</p>
                    <div data-figma="Frame" style={{position: "absolute", top: "123.59px", left: "10.99px", display: "flex", flexDirection: "row", alignItems: "center", padding: "4.94px 8.79px 4.94px 8.79px", borderRadius: "5.49px", background: "#FFFFFF"}}>
                      <p data-figma="Set Reminder" style={{whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "7.14px", lineHeight: "normal", margin: 0}}>Set Reminder</p>
                    </div>
                  </div>
                </div>
                <div data-figma="Frame" style={{display: "flex", flexDirection: "row", gap: "3.3px", alignItems: "center", background: "#FFFFFF"}}>
                  <div data-figma="Ellipse" style={{width: "8.79px", height: "3.3px", borderRadius: "50%", background: "#353241", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{width: "3.3px", height: "3.3px", borderRadius: "50%", background: "#E2E0E6", flexShrink: 0}} />
                  <div data-figma="Ellipse" style={{width: "3.3px", height: "3.3px", borderRadius: "50%", background: "#E2E0E6", flexShrink: 0}} />
                </div>
              </div>
              <div data-figma="Frame 29" style={{position: "absolute", top: "186.21px", left: 0, width: "164.79px", display: "flex", flexDirection: "column", gap: "7.14px"}}>
                <div data-figma="Frame 28" style={{alignSelf: "stretch", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                  <p data-figma="Subscriptions" style={{whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "9.89px", lineHeight: "normal", margin: 0}}>Subscriptions</p>
                  <p data-figma="View all ›" style={{whiteSpace: "nowrap", color: "#18171D", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "7.14px", lineHeight: "normal", margin: 0}}>View all ›</p>
                </div>
                <div data-figma="Plan Card · Community" style={{alignSelf: "stretch", display: "flex", flexDirection: "column", gap: "5.49px", padding: "10.99px 10.99px 10.99px 10.99px", borderRadius: "8.79px", background: "var(--surface-base)", border: "0.55px solid var(--border-default)", boxSizing: "border-box"}}>
                  <div data-figma="Frame 21" style={{alignSelf: "stretch", display: "flex", flexDirection: "column", gap: "4.94px"}}>
                    <div data-figma="Frame 19" style={{width: "48.34px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "2.75px"}}>
                      <p data-figma="Community" style={{whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "8.79px", lineHeight: "normal", margin: 0}}>Community</p>
                      <div data-figma="Frame" style={{alignSelf: "stretch", display: "flex", flexDirection: "row", gap: "1.1px", alignItems: "center"}}>
                        <p data-figma="₹199" style={{whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "12.08px", lineHeight: "normal", margin: 0}}>₹199</p>
                        <p data-figma="/mo" style={{whiteSpace: "nowrap", color: "#6C6C77", fontFamily: "var(--site-font)", fontWeight: 400, fontSize: "7.14px", lineHeight: "normal", margin: 0}}>/mo</p>
                      </div>
                    </div>
                    <p data-figma="Community posts & Lives" style={{whiteSpace: "nowrap", color: "#5F5F69", fontFamily: "var(--site-font)", fontWeight: 400, fontSize: "7.14px", lineHeight: "normal", margin: 0}}>Community posts & Lives</p>
                    <div data-figma="Frame 20" style={{alignSelf: "stretch", display: "flex", flexDirection: "column", gap: "2.75px"}}>
                      <div data-figma="Button" style={{width: "141.72px", flexShrink: 0, height: "27.18px", display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center", padding: "4.39px 13.18px 4.39px 13.18px", borderRadius: "4.39px", background: "var(--action-primary)"}}>
                        <p data-figma="Button" style={{whiteSpace: "nowrap", color: "var(--text-inverse)", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "8.79px", lineHeight: "13.18px", margin: 0}}>Subscribe</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div data-figma="Plan Card · Inner Circle" style={{alignSelf: "stretch", display: "flex", flexDirection: "column", gap: "3.3px", padding: "10.99px 10.99px 10.99px 10.99px", borderRadius: "8.79px", background: "var(--surface-base)", border: "0.55px solid var(--border-default)", boxSizing: "border-box"}}>
                  <div data-figma="Frame 23" style={{alignSelf: "stretch", display: "flex", flexDirection: "column", gap: "3.3px"}}>
                    <div data-figma="Frame 22" style={{alignSelf: "stretch", display: "flex", flexDirection: "column", gap: "3.3px"}}>
                      <p data-figma="Inner Circle" style={{whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "8.79px", lineHeight: "normal", margin: 0}}>Inner Circle</p>
                      <div data-figma="Frame" style={{display: "flex", flexDirection: "row", gap: "1.1px", alignItems: "center"}}>
                        <p data-figma="₹599" style={{whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "12.08px", lineHeight: "normal", margin: 0}}>₹599</p>
                        <p data-figma="/mo" style={{whiteSpace: "nowrap", color: "#6C6C77", fontFamily: "var(--site-font)", fontWeight: 400, fontSize: "7.14px", lineHeight: "normal", margin: 0}}>/mo</p>
                      </div>
                      <p data-figma="Everything + 1:1 access" style={{whiteSpace: "nowrap", color: "#5F5F69", fontFamily: "var(--site-font)", fontWeight: 400, fontSize: "7.14px", lineHeight: "normal", margin: 0}}>Everything + 1:1 access</p>
                    </div>
                    <div data-figma="Button" style={{width: "141.72px", flexShrink: 0, height: "27.18px", display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center", padding: "4.39px 13.18px 4.39px 13.18px", borderRadius: "4.39px", background: "var(--action-primary)"}}>
                      <p data-figma="Button" style={{whiteSpace: "nowrap", color: "var(--text-inverse)", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "8.79px", lineHeight: "13.18px", margin: 0}}>Subscribe</p>
                    </div>
                  </div>
                </div>
                <div data-figma="Frame 31" style={{alignSelf: "stretch", display: "flex", flexDirection: "column", gap: "5.49px"}}>
                  <div data-figma="Frame 30" style={{width: "123.59px", flexShrink: 0, height: "24.17px", overflow: "hidden", position: "relative"}}>
                    <div data-figma="Frame 26" style={{position: "absolute", top: 0, left: 0, width: "123.59px", display: "flex", flexDirection: "column", gap: "5.49px"}}>
                      <div data-figma="Frame 25" style={{width: "123.59px", flexShrink: 0, height: "24.17px", overflow: "hidden", position: "relative"}}>
                        <div data-figma="Sticky Badge · Create your own website" style={{position: "absolute", top: "1894.01px", left: 0, display: "flex", flexDirection: "row", gap: "4.39px", alignItems: "center", justifyContent: "center", padding: "7.14px 9.89px 7.14px 9.89px", borderRadius: "548.76px", background: "#353241", boxShadow: "0px 3.3px 8.79px 0px rgba(0, 0, 0, 0.18)"}}>
                          <Sparkle size={8} color="#FFFFFF" style={{flexShrink: 0}} />
                          <p data-figma="Create your own website" style={{whiteSpace: "nowrap", color: "#FFFFFF", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "7.69px", lineHeight: "normal", margin: 0}}>Create your own website</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div data-figma="Footer · Redesigned" style={{position: "absolute", top: "1940.15px", left: 0, width: "791px", height: "94.48px", overflow: "hidden"}}>
            <div data-figma="Frame" style={{position: "absolute", top: "17.58px", left: "43.94px", width: "703.11px", height: "17.58px", overflow: "hidden"}}>
              <Lightning size={8} color="var(--icon-primary)" style={{position: "absolute", top: "4.39px", left: 0, flexShrink: 0}} />
              <p data-figma="Powered by Creator-O" style={{position: "absolute", top: "4.39px", left: "13.18px", whiteSpace: "nowrap", color: "#5F5F69", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "7.69px", lineHeight: "normal", margin: 0}}>Powered by Creator-O</p>
              <div data-figma="Social Icons" style={{position: "absolute", top: "3.3px", left: "582.81px", width: "10.99px", height: "10.99px"}}>
                <div data-figma="Vector" style={{position: "absolute", top: 0, left: 0, width: "10.98px", height: "10.98px", flexShrink: 0}} />
                <div data-figma="Vector" style={{position: "absolute", top: "2.67px", left: "2.67px", width: "5.64px", height: "5.64px", flexShrink: 0}} />
                <div data-figma="Vector" style={{position: "absolute", top: "1.9px", left: "7.77px", width: "1.32px", height: "1.32px", background: "#000100", flexShrink: 0}} />
              </div>
              <div data-figma="Social Icons" style={{position: "absolute", top: "3.3px", left: "600.39px", width: "10.99px", height: "10.99px"}}>
                <div data-figma="Vector" style={{position: "absolute", top: "1.62px", left: "0.01px", width: "10.99px", height: "7.74px", flexShrink: 0}} />
                <div data-figma="Vector" style={{position: "absolute", top: "3.86px", left: "4.38px", width: "2.87px", height: "3.27px", flexShrink: 0}} />
              </div>
              <div data-figma="Social Icons" style={{position: "absolute", top: "3.3px", left: "617.97px", width: "10.99px", height: "10.99px"}}>
                <div data-figma="Vector" style={{position: "absolute", top: "0.44px", left: "2.16px", width: "8.21px", height: "10.55px", flexShrink: 0}} />
                <div data-figma="Vector" style={{position: "absolute", top: "0.44px", left: "1.21px", width: "8.63px", height: "10.11px", flexShrink: 0}} />
                <div data-figma="Vector" style={{position: "absolute", top: 0, left: "0.69px", width: "9.16px", height: "9.98px", flexShrink: 0}} />
              </div>
              <p data-figma="2.4K Subscribers" style={{position: "absolute", top: "3.3px", left: "639.94px", whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "7.69px", lineHeight: "normal", margin: 0}}>2.4K Subscribers</p>
            </div>
            <div data-figma="Rectangle" style={{position: "absolute", top: "48.34px", left: "43.94px", width: "703.11px", height: "0.55px", background: "#F0EEEB"}} />
            <p data-figma="© 2026 Maya Chen · creators.app/mayachen" style={{position: "absolute", top: "63.72px", left: "43.94px", whiteSpace: "nowrap", color: "#6C6C77", fontFamily: "var(--site-font)", fontWeight: 400, fontSize: "7.14px", lineHeight: "normal", margin: 0}}>© 2026 Maya Chen · creators.app/mayachen</p>
            <div data-figma="Frame" style={{position: "absolute", top: "58.23px", left: "632.8px", display: "flex", flexDirection: "row", alignItems: "center", padding: "6.04px 10.99px 6.04px 10.99px", borderRadius: "5.49px", background: "var(--surface-base)", border: "0.55px solid var(--border-default)", boxSizing: "border-box"}}>
              <p data-figma="Create your own website" style={{whiteSpace: "nowrap", color: "#353241", fontFamily: "var(--site-font)", fontWeight: 600, fontSize: "7.69px", lineHeight: "normal", margin: 0}}>Create your own website</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
