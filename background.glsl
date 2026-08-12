/* ==========================================================================
   GLSL WEBGL FRAGMENT SHADER - ROMANTIC WINE/PLUM ANIMATED BACKGROUND
   ========================================================================== */
precision mediump float;

uniform vec2 u_resolution;
uniform float u_time;

// Random function for GLSL noise
float rand(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

// Romantic heart shape distance function
float heartSDF(vec2 st) {
    st.x *= 1.2;
    st.y -= 0.1;
    float a = atan(st.x, st.y) / 3.141593;
    float r = length(st);
    float h = abs(a);
    float d = (13.0*cos(a) - 5.0*cos(2.0*a) - 2.0*cos(3.0*a) - cos(4.0*a)) / 16.0;
    return smoothstep(0.05, 0.0, r - abs(d) * 0.25);
}

void main() {
    vec2 st = gl_FragCoord.xy / u_resolution.xy;
    st.x *= u_resolution.x / u_resolution.y;

    // Deep Wine to Plum Gradient
    vec3 wineDark = vec3(0.07, 0.02, 0.12);  // #12051E
    vec3 wineMid  = vec3(0.18, 0.05, 0.25);  // #2E0D40
    vec3 plumLight= vec3(0.28, 0.08, 0.35);  // #471459
    vec3 goldGlow = vec3(0.83, 0.68, 0.21);  // #D4AF37

    // Radial gradient movement
    vec2 center = vec2(0.5 * (u_resolution.x / u_resolution.y), 0.5);
    center.x += sin(u_time * 0.3) * 0.1;
    center.y += cos(u_time * 0.4) * 0.1;

    float dist = length(st - center);
    vec3 color = mix(plumLight, wineMid, smoothstep(0.0, 0.6, dist));
    color = mix(color, wineDark, smoothstep(0.4, 0.9, dist));

    // Floating heart particles layer
    for (int i = 0; i < 12; i++) {
        float fi = float(i);
        vec2 p = vec2(
            fract(rand(vec2(fi, 1.1)) + u_time * 0.03 * (0.5 + 0.5 * rand(vec2(fi, 2.2)))),
            fract(rand(vec2(fi, 3.3)) + u_time * 0.08 * (0.8 + 0.2 * rand(vec2(fi, 4.4))))
        );
        p.x *= (u_resolution.x / u_resolution.y);

        vec2 diff = (st - p) * 12.0;
        float heart = heartSDF(diff);
        vec3 heartColor = mix(vec3(1.0, 0.46, 0.56), goldGlow, rand(vec2(fi, 5.5)));
        color += heart * heartColor * 0.35 * (0.6 + 0.4 * sin(u_time * 2.0 + fi));
    }

    gl_FragColor = vec4(color, 1.0);
}
