from flask import Blueprint, g, jsonify, request

from auth import login_required
from extensions import db
from models import Appointment, Feedback, LawyerProfile, User

feedback_bp = Blueprint("feedback", __name__, url_prefix="/api")


@feedback_bp.route("/feedback", methods=["POST"])
@login_required(roles=["client"])
def give_feedback():
    data = request.get_json(silent=True) or {}
    appt_id = data.get("appointment_id")
    appt = db.session.get(Appointment, appt_id) if isinstance(appt_id, int) else None
    if appt is None or appt.client_id != g.current_user.id:
        return jsonify({"error": "Appointment not found."}), 404
    if appt.status != "Confirmed":
        return jsonify({"error": "You can give feedback only on an accepted appointment."}), 400
    rating = data.get("rating")
    comment = str(data.get("comment", "")).strip()
    if rating not in (1, 2, 3, 4, 5):
        return jsonify({"error": "Choose a rating from 1 to 5."}), 400
    if not 10 <= len(comment) <= 1000:
        return jsonify({"error": "Feedback must be 10 to 1000 characters."}), 400
    if Feedback.query.filter_by(appointment_id=appt.id).first():
        return jsonify({"error": "You have already given feedback for this appointment."}), 409
    db.session.add(Feedback(appointment_id=appt.id, client_id=g.current_user.id,
                            lawyer_id=appt.lawyer_id, rating=rating, comment=comment))
    db.session.commit()
    return jsonify({"ok": True}), 201


@feedback_bp.route("/lawyer/feedback")
@login_required(roles=["lawyer"])
def lawyer_feedback():
    """Only approved feedback, and without the client's name."""
    profile = LawyerProfile.query.filter_by(user_id=g.current_user.id).first()
    if profile is None:
        return jsonify([])
    rows = Feedback.query.filter_by(lawyer_id=profile.id, status="Approved").order_by(Feedback.id.desc())
    return jsonify([{"rating": f.rating, "comment": f.comment} for f in rows])


@feedback_bp.route("/admin/feedback")
@login_required(roles=["admin"])
def all_feedback():
    out = []
    for f in Feedback.query.order_by(Feedback.id.desc()):
        client = db.session.get(User, f.client_id)
        lawyer = db.session.get(LawyerProfile, f.lawyer_id)
        out.append({"id": f.id, "rating": f.rating, "comment": f.comment, "status": f.status,
                    "client_name": client.full_name if client else "Client",
                    "lawyer_name": lawyer.name if lawyer else "Lawyer"})
    return jsonify(out)


@feedback_bp.route("/admin/feedback/<int:feedback_id>", methods=["POST"])
@login_required(roles=["admin"])
def review_feedback(feedback_id):
    item = db.session.get(Feedback, feedback_id)
    status = (request.get_json(silent=True) or {}).get("status")
    if item is None:
        return jsonify({"error": "Feedback not found."}), 404
    if status not in ("Approved", "Private"):
        return jsonify({"error": "Invalid action."}), 400
    item.status = status
    db.session.commit()
    return jsonify({"ok": True})
