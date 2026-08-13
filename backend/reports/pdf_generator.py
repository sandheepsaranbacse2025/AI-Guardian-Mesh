import io
import datetime
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle

def generate_pdf_report(incident_data: dict) -> io.BytesIO:
    buffer = io.BytesIO()
    
    # 1. Page template setup
    doc = SimpleDocTemplate(
        buffer,
        pagesize=letter,
        rightMargin=54,
        leftMargin=54,
        topMargin=54,
        bottomMargin=54
    )
    
    story = []
    
    # Styles
    styles = getSampleStyleSheet()
    
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=24,
        leading=28,
        textColor=colors.HexColor('#07111F'),
        spaceAfter=15
    )
    
    h2_style = ParagraphStyle(
        'SectionHeader',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=14,
        leading=18,
        textColor=colors.HexColor('#7C4DFF'),
        spaceBefore=12,
        spaceAfter=6,
        keepWithNext=True
    )
    
    body_style = ParagraphStyle(
        'DocBody',
        parent=styles['BodyText'],
        fontName='Helvetica',
        fontSize=10,
        leading=14,
        textColor=colors.HexColor('#2c3e50'),
        spaceAfter=8
    )
    
    header_meta_style = ParagraphStyle(
        'HeaderMeta',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9,
        leading=11,
        textColor=colors.HexColor('#7f8c8d'),
        spaceAfter=15
    )

    # Title Banner / Header
    story.append(Paragraph("AI GUARDIAN MESH", title_style))
    story.append(Paragraph("PREDICTIVE EMERGENCY INTELLIGENCE REPORT", ParagraphStyle('Sub', parent=title_style, fontSize=12, leading=14, textColor=colors.HexColor('#00E5FF'))))
    story.append(Paragraph(f"Generated: {datetime.datetime.utcnow().strftime('%Y-%m-%d %H:%M:%S UTC')} | Classification: SECURE COMMAND LEVEL", header_meta_style))
    story.append(Spacer(1, 10))
    
    # Executive Summary Table / Key Metrics
    story.append(Paragraph("1. Executive Summary", h2_style))
    summary_text = (
        f"This report outlines the automatic detection and predictive analytics response for "
        f"<b>{incident_data.get('title', 'Unknown Incident')}</b> (Category: {incident_data.get('category', 'General')}). "
        f"The incident was registered on {incident_data.get('created_at', 'N/A')} with an AI Fusion confidence score of "
        f"{int(incident_data.get('confidence', 0.0) * 100)}%. Immediate alert status was evaluated as <b>{incident_data.get('priority', 'Yellow')}</b>."
    )
    story.append(Paragraph(summary_text, body_style))
    story.append(Spacer(1, 10))
    
    # Core Incident Metadata Table
    story.append(Paragraph("2. Operational Telemetry", h2_style))
    data = [
        [Paragraph("<b>Parameter</b>", body_style), Paragraph("<b>Value</b>", body_style)],
        [Paragraph("Incident ID", body_style), Paragraph(str(incident_data.get('id', 'N/A')), body_style)],
        [Paragraph("Category", body_style), Paragraph(incident_data.get('category', 'N/A'), body_style)],
        [Paragraph("Current Status", body_style), Paragraph(incident_data.get('status', 'N/A'), body_style)],
        [Paragraph("Risk Threat Level", body_style), Paragraph(incident_data.get('priority', 'N/A'), body_style)],
        [Paragraph("Coordinates (Lat, Lon)", body_style), Paragraph(f"{incident_data.get('latitude', 0.0):.4f}, {incident_data.get('longitude', 0.0):.4f}", body_style)],
        [Paragraph("Origin Source", body_style), Paragraph(incident_data.get('source', 'System'), body_style)]
    ]
    t = Table(data, colWidths=[2.5*inch, 4.0*inch])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#07111F')),
        ('TEXTCOLOR', (0,0), (-1,0), colors.white),
        ('ALIGN', (0,0), (-1,-1), 'LEFT'),
        ('BOTTOMPADDING', (0,0), (-1,0), 6),
        ('TOPPADDING', (0,0), (-1,0), 6),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#bdc3c7')),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor('#f8f9fa')])
    ]))
    story.append(t)
    story.append(Spacer(1, 15))
    
    # Explainable AI Analysis / Contributing Evidence
    story.append(Paragraph("3. Explainable AI (XAI) Synthesis", h2_style))
    explanation = incident_data.get('description', 'No explanation provided.')
    story.append(Paragraph(explanation, body_style))
    story.append(Spacer(1, 10))
    
    # Recommended Response Checklist
    story.append(Paragraph("4. Recommended Tactical Action Plan", h2_style))
    story.append(Paragraph("<b>[Immediate Priority]</b> Dispatch nearby response units mapped under active personnel rosters.", body_style))
    story.append(Paragraph("<b>[Infrastructure Node]</b> Alert local municipal traffic control grids to initiate secondary evacuation routes and emergency priority light triggers.", body_style))
    story.append(Paragraph("<b>[Citizen Notifications]</b> Trigger localized mesh warning broadcast via SMS / Voice gateway warning sirens.", body_style))
    story.append(Paragraph("<b>[Medical Overlay]</b> Route casualty estimate updates to hospitals currently demonstrating 'Normal' status buffers.", body_style))
    
    # Build Document
    doc.build(story)
    buffer.seek(0)
    return buffer
