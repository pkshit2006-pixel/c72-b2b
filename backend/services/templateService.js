const EmailTemplate = require("../models/EmailTemplate");

/**
 * templateService.js
 * Compiles stored HTML templates by injecting variables.
 */

exports.compileTemplate = async (templateName, data = {}) => {
  const template = await EmailTemplate.findOne({ name: templateName });
  if (!template) {
    throw new Error(`Template '${templateName}' not found`);
  }

  let compiledHtml = template.bodyHtml;
  let compiledSubject = template.subject;

  // Replace variables like {{name}} with data.name
  if (template.variables && template.variables.length > 0) {
    template.variables.forEach(variable => {
      const key = variable.replace(/[{}]/g, ''); // strip {{ }}
      const value = data[key] || "";
      const regex = new RegExp(variable, "g");
      compiledHtml = compiledHtml.replace(regex, value);
      compiledSubject = compiledSubject.replace(regex, value);
    });
  }

  return { html: compiledHtml, subject: compiledSubject, templateId: template._id };
};
